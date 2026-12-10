/*!
 * Copyright (c) 2026-present, Okta, Inc. and/or its affiliates. All rights reserved.
 * The Okta software accompanied by this notice is provided pursuant to the Apache License, Version 2.0 (the "License.")
 *
 * You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0.
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 *
 * See the License for the specific language governing permissions and limitations under the License.
 */

import { renderWithOdysseyProvider } from "@okta/odyssey-test-tooling/browser";
import { useCallback, useState } from "react";
import { page, userEvent } from "vitest/browser";

import { Button } from "../Buttons/Button.js";
import { translate as odysseyTranslate } from "../i18n.generated/i18n.js";
import { DatePicker } from "./DatePicker.js";

const timeZoneOptions = [
  { label: "Eastern Time", value: "America/New_York" },
  { label: "Tokyo Time", value: "Asia/Tokyo" },
];

const earlierThanMinimumMessage =
  "Date entered is earlier than allowed dates. Select a date from the range available in the calendar.";
const laterThanMaximumMessage =
  "Date entered is later than the allowed dates. Select a date from the range available in the calendar.";

// Every prop but `value` is memoized so `value` is the only one whose identity changes between renders. `DatePicker` is a `React.memo` wrapper, so this is the render path a memoizing consumer actually takes, and it is the path where a picker that stopped following `value` would go unnoticed.
const DatePickerWithOutsideWrites = ({
  initialValue,
  nextValue,
}: {
  initialValue?: string;
  nextValue: string;
}) => {
  const [value, setValue] = useState(initialValue);

  const onCalendarDateChange = useCallback(
    ({ value: selectedValue }: { value?: string }) => setValue(selectedValue),
    [],
  );

  const onWriteClick = useCallback(() => setValue(nextValue), [nextValue]);

  const onClearClick = useCallback(() => setValue(""), []);

  return (
    <>
      <DatePicker
        label="Date picker label"
        onCalendarDateChange={onCalendarDateChange}
        onInputChange={setValue}
        timeZone="UTC"
        value={value}
      />
      <Button label="write" onClick={onWriteClick} variant="primary" />
      <Button label="clear" onClick={onClearClick} variant="secondary" />
    </>
  );
};

describe(DatePicker.displayName!, () => {
  test("displays the DatePicker", async () => {
    const { container } = await renderWithOdysseyProvider(
      <DatePicker label="date time picker label" />,
    );

    await expect(container).toBeAccessible();

    await expect
      .element(page.getByLabelText("date time picker label"))
      .toBeInTheDocument();
  });

  test("displays the correct date when a value is passed in", async () => {
    const { container } = await renderWithOdysseyProvider(
      <DatePicker
        label="date time picker label"
        timeZone="America/New_York"
        value="2024-07-21T03:00:00.000Z"
      />,
    );

    await expect(container).toBeAccessible();

    await expect
      .element(page.getByLabelText("date time picker label"))
      .toHaveValue("07/20/2024");
  });

  test("displays the correct date when timezone is changed", async () => {
    const { container } = await renderWithOdysseyProvider(
      <DatePicker
        label="date time picker label"
        timeZone="Asia/Hong_Kong"
        value="2024-07-21T03:00:00.000Z"
      />,
    );

    await expect(container).toBeAccessible();

    await expect
      .element(page.getByLabelText("date time picker label"))
      .toHaveValue("07/21/2024");
  });

  test("controlled date picker — calendar accessibility", async () => {
    const ControlledDatePicker = () => {
      const [value, setValue] = useState("2024-07-11T03:00:00.000Z");

      return (
        <DatePicker
          hint="Select a date."
          label="Date picker label"
          onCalendarDateChange={({ value: newValue }) =>
            setValue(newValue ?? "")
          }
          value={value}
        />
      );
    };

    await renderWithOdysseyProvider(<ControlledDatePicker />);

    const calendarButton = page.getByLabelText(
      odysseyTranslate("picker.labels.date.choose"),
    );
    await userEvent.click(calendarButton);

    const dialog = page.getByRole("dialog");
    await expect.element(dialog).toBeVisible();
    // color-contrast disabled due to axe checking cells individually causing timeout in CI
    await expect
      .element(dialog)
      .toBeAccessible({ disabledRules: ["color-contrast"] });
  });

  test("controlled date picker — closes calendar on Escape", async () => {
    const ControlledDatePicker = () => {
      const [value, setValue] = useState("2024-07-11T03:00:00.000Z");

      return (
        <DatePicker
          hint="Select a date."
          label="Date picker label"
          onCalendarDateChange={({ value: newValue }) =>
            setValue(newValue ?? "")
          }
          value={value}
        />
      );
    };

    await renderWithOdysseyProvider(<ControlledDatePicker />);

    const calendarButton = page.getByLabelText(
      odysseyTranslate("picker.labels.date.choose"),
    );
    await userEvent.click(calendarButton);

    await expect.element(page.getByRole("dialog")).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await expect.element(page.getByRole("dialog")).not.toBeInTheDocument();
  });

  // The calendar popup used to render at a hardcoded viewport-wide width and overflow narrow parents, clipping the last (Saturday) column.
  test("calendar popup in a narrow container shows every column", async () => {
    const { container } = await renderWithOdysseyProvider(
      <div style={{ width: "320px" }}>
        <DatePicker
          label="Date picker label"
          value="2024-07-11T03:00:00.000Z"
        />
      </div>,
    );

    const calendarButton = page.getByLabelText(
      odysseyTranslate("picker.labels.date.choose"),
    );
    await userEvent.click(calendarButton);

    const dialog = page.getByRole("dialog");
    await expect.element(dialog).toBeVisible();

    // No accessible query distinguishes the day-grid row container, so reach for the MUI class to assert the seven columns are not horizontally clipped.
    const weekRow = dialog
      .element()
      .querySelector(".MuiDayCalendar-weekContainer")!;
    expect(weekRow.scrollWidth).toBeLessThanOrEqual(weekRow.clientWidth);

    // color-contrast disabled due to axe checking cells individually causing timeout in CI
    await expect
      .element(dialog)
      .toBeAccessible({ disabledRules: ["color-contrast"] });

    await expect(container).toBeAccessible();
  });

  test("controlled date picker with calendar date selected", async () => {
    const ControlledDatePicker = () => {
      const [value, setValue] = useState("2024-07-11T03:00:00.000Z");

      return (
        <DatePicker
          hint="Select a date."
          label="Date picker label"
          onCalendarDateChange={({ value: newValue }) =>
            setValue(newValue ?? "")
          }
          value={value}
        />
      );
    };

    const { container } = await renderWithOdysseyProvider(
      <ControlledDatePicker />,
    );

    const calendarButton = page.getByLabelText(
      odysseyTranslate("picker.labels.date.choose"),
    );
    await userEvent.click(calendarButton);

    const dialog = page.getByRole("dialog");
    await expect.element(dialog).toBeVisible();

    const dateButton = dialog.getByText("26");
    await userEvent.click(dateButton);

    await expect(container).toBeAccessible();

    await expect.element(page.getByRole("textbox")).toHaveValue("07/26/2024");
  });

  test("value replaced from outside a controlled field", async () => {
    const { container } = await renderWithOdysseyProvider(
      <DatePickerWithOutsideWrites
        initialValue="2024-07-15T00:00:00.000Z"
        nextValue="2025-01-02T00:00:00.000Z"
      />,
    );

    await expect(container).toBeAccessible();
    await expect.element(page.getByRole("textbox")).toHaveValue("07/15/2024");

    await userEvent.click(page.getByRole("button", { name: "write" }));

    await expect.element(page.getByRole("textbox")).toHaveValue("01/02/2025");
    await expect(container).toBeAccessible();
  });

  test("value written from outside a field that mounted empty", async () => {
    const { container } = await renderWithOdysseyProvider(
      <DatePickerWithOutsideWrites nextValue="2025-01-02T00:00:00.000Z" />,
    );

    await expect(container).toBeAccessible();
    await expect.element(page.getByRole("textbox")).toHaveValue("");

    await userEvent.click(page.getByRole("button", { name: "write" }));

    await expect.element(page.getByRole("textbox")).toHaveValue("01/02/2025");
    await expect(container).toBeAccessible();
  });

  test("controlled value cleared from outside", async () => {
    const { container } = await renderWithOdysseyProvider(
      <DatePickerWithOutsideWrites
        initialValue="2024-07-15T00:00:00.000Z"
        nextValue="2025-01-02T00:00:00.000Z"
      />,
    );

    await expect.element(page.getByRole("textbox")).toHaveValue("07/15/2024");

    await userEvent.click(page.getByRole("button", { name: "clear" }));

    await expect.element(page.getByRole("textbox")).toHaveValue("");
    await expect(container).toBeAccessible();
  });

  test("typing into an uncontrolled field", async () => {
    await renderWithOdysseyProvider(
      <DatePicker
        defaultValue="2024-07-15T00:00:00.000Z"
        label="Date picker label"
        timeZone="UTC"
      />,
    );

    const dateInput = page.getByRole("textbox");
    await expect.element(dateInput).toHaveValue("07/15/2024");

    await userEvent.fill(dateInput, "");
    await userEvent.type(dateInput, "12252025");

    await expect.element(dateInput).toHaveValue("12/25/2025");
  });

  test("selecting a calendar date in an uncontrolled field", async () => {
    await renderWithOdysseyProvider(
      <DatePicker
        defaultValue="2024-07-15T00:00:00.000Z"
        label="Date picker label"
        timeZone="UTC"
      />,
    );

    await userEvent.click(
      page.getByLabelText(odysseyTranslate("picker.labels.date.choose")),
    );

    const dialog = page.getByRole("dialog");
    await expect.element(dialog).toBeVisible();

    await userEvent.click(dialog.getByText("26"));

    await expect.element(page.getByRole("textbox")).toHaveValue("07/26/2024");
  });

  test("typing into a controlled field", async () => {
    await renderWithOdysseyProvider(
      <DatePickerWithOutsideWrites
        initialValue="2024-07-15T00:00:00.000Z"
        nextValue="2025-01-02T00:00:00.000Z"
      />,
    );

    const dateInput = page.getByRole("textbox");
    await expect.element(dateInput).toHaveValue("07/15/2024");

    await userEvent.fill(dateInput, "");
    await userEvent.type(dateInput, "12252025");

    await expect.element(dateInput).toHaveValue("12/25/2025");
  });

  test("time zone chosen from the time zone picker", async () => {
    await renderWithOdysseyProvider(
      <DatePicker
        label="Date"
        timeZone="America/New_York"
        timeZoneOptions={timeZoneOptions}
        timeZonePickerLabel="Time zone"
        value="2024-07-21T03:00:00.000Z"
      />,
    );

    await expect.element(page.getByLabelText("Date")).toHaveValue("07/20/2024");

    await userEvent.click(page.getByLabelText("Time zone"));
    await userEvent.click(page.getByRole("option", { name: "Tokyo Time" }));

    await expect.element(page.getByLabelText("Date")).toHaveValue("07/21/2024");
    await expect
      .element(page.getByLabelText("Time zone"))
      .toHaveValue("Tokyo Time");
  });

  test("calendar selection reports the zone and value", async () => {
    const onCalendarDateChange = vi.fn();
    await renderWithOdysseyProvider(
      <DatePicker
        defaultValue="2024-07-15T00:00:00.000Z"
        label="Date"
        onCalendarDateChange={onCalendarDateChange}
        timeZone="UTC"
      />,
    );

    await userEvent.click(page.getByLabelText("Choose date"));
    await userEvent.click(page.getByRole("dialog").getByText("26"));

    expect(onCalendarDateChange).toHaveBeenCalledWith({
      value: "2024-07-26T00:00:00.000Z",
      timeZone: "UTC",
    });
  });

  test("date typed before the minimum date", async () => {
    const onInputChange = vi.fn();
    await renderWithOdysseyProvider(
      <DatePicker
        label="Date"
        minDate="2024-07-10"
        onInputChange={onInputChange}
        timeZone="UTC"
      />,
    );

    // `fill` sends the whole date in one input event. `type` focuses the field and types at once, but MUI picks the active section in a timer after focus. On a busy machine that timer fires mid-typing, and the keys before it are dropped.
    await userEvent.fill(page.getByLabelText("Date"), "07/01/2024");

    await expect
      .element(page.getByText(earlierThanMinimumMessage))
      .toBeVisible();
    expect(onInputChange).not.toHaveBeenCalled();
  });

  test("value after the maximum date", async () => {
    await renderWithOdysseyProvider(
      <DatePicker
        label="Date"
        maxDate="2024-07-10"
        timeZone="UTC"
        value="2024-08-15T00:00:00.000Z"
      />,
    );

    await expect.element(page.getByText(laterThanMaximumMessage)).toBeVisible();
  });

  test("read only and disabled fields hide the calendar button", async () => {
    await renderWithOdysseyProvider(
      <>
        <DatePicker isReadOnly label="Read only" />
        <DatePicker isDisabled label="Disabled" />
      </>,
    );

    await expect
      .element(page.getByLabelText("Choose date"))
      .not.toBeInTheDocument();
  });

  test("calendar day disabled by isDateEnabled", async () => {
    await renderWithOdysseyProvider(
      <DatePicker
        defaultValue="2024-07-15T12:00:00.000Z"
        isDateEnabled={(date) => date.getUTCDate() !== 26}
        label="Date"
        timeZone="UTC"
      />,
    );

    await userEvent.click(page.getByLabelText("Choose date"));

    await expect
      .element(page.getByRole("dialog").getByRole("gridcell", { name: "26" }))
      .toBeDisabled();
  });

  test("year chosen from the year view", async () => {
    await renderWithOdysseyProvider(
      <DatePicker
        defaultValue="2024-07-15T12:00:00.000Z"
        isYearEnabled={(date) => date.getUTCFullYear() !== 2026}
        label="Date"
        timeZone="UTC"
      />,
    );

    await userEvent.click(page.getByLabelText("Choose date"));

    const dialog = page.getByRole("dialog");
    await userEvent.click(
      dialog.getByRole("button", {
        name: "calendar view is open, switch to year view",
      }),
    );

    await expect
      .element(dialog.getByRole("radio", { name: "2026" }))
      .toBeDisabled();

    await userEvent.click(dialog.getByRole("radio", { name: "2023" }));

    await expect.element(page.getByLabelText("Date")).toHaveValue("07/15/2023");
  });

  test("touch device opens the calendar with accept and cancel actions", async () => {
    const realMatchMedia = window.matchMedia.bind(window);
    // MUI picks the mobile layout from the `pointer: fine` media query, which a desktop test browser can't switch off any other way.
    const matchMediaSpy = vi
      .spyOn(window, "matchMedia")
      .mockImplementation((query) =>
        realMatchMedia(query.includes("pointer: fine") ? "not all" : query),
      );
    onTestFinished(() => matchMediaSpy.mockRestore());

    const onCalendarDateChange = vi.fn();
    await renderWithOdysseyProvider(
      <DatePicker
        defaultValue="2024-07-15T12:00:00.000Z"
        label="Date"
        onCalendarDateChange={onCalendarDateChange}
        timeZone="UTC"
      />,
    );

    await userEvent.click(page.getByLabelText("Choose date"));

    const dialog = page.getByRole("dialog");
    await expect
      .element(dialog.getByRole("button", { name: "Cancel" }))
      .toBeVisible();

    await userEvent.click(dialog.getByText("26"));
    await userEvent.click(dialog.getByRole("button", { name: "Apply" }));

    expect(onCalendarDateChange).toHaveBeenLastCalledWith({
      value: "2024-07-26T12:00:00.000Z",
      timeZone: "UTC",
    });
  });
});
