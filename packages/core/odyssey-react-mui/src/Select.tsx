/*!
 * Copyright (c) 2022-present, Okta, Inc. and/or its affiliates. All rights reserved.
 * The Okta software accompanied by this notice is provided pursuant to the Apache License, Version 2.0 (the "License.")
 *
 * You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0.
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 *
 * See the License for the specific language governing permissions and limitations under the License.
 */

import styled from "@emotion/styled";
import {
  ListItemSecondaryAction,
  ListSubheader,
  Box as MuiBox,
  Checkbox as MuiCheckbox,
  Chip as MuiChip,
  MenuItem as MuiMenuItem,
  Select as MuiSelect,
  SelectProps as MuiSelectProps,
  SelectChangeEvent,
} from "@mui/material";
import {
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";

import type { HtmlProps } from "./HtmlProps.js";

import { Field } from "./Field.js";
import {
  FieldComponentProps,
  FieldComponentRenderProps,
} from "./FieldComponentProps.js";
import { useTranslation } from "./i18n.generated/i18n.js";
import { CheckIcon, CloseCircleFilledIcon } from "./icons.generated/index.js";
import {
  ComponentControlledState,
  FocusHandle,
  getControlState,
  useInputValues,
} from "./inputUtils.js";
import {
  DesignTokens,
  useOdysseyDesignTokens,
} from "./OdysseyDesignTokensContext.js";
import { normalizedKey } from "./useNormalizedKey.js";

export type SelectOption = {
  /**
   * The name a screen reader announces for the option, when it should differ from the visible `text`. Use it when `text` is a symbol or abbreviation a screen reader may skip or misread, such as `≥` announced as "is at least". Applies to options, not headings.
   */
  ariaLabel?: string;
  language?: string;
  text: string;
  type?: "heading" | "option";
  value?: string;
};

const SelectContainer = styled.div`
  position: relative;
  width: 100%;
  display: flex;
`;

const ChipsPositioningContainer = styled("div", {
  shouldForwardProp: (prop) => prop !== "odysseyDesignTokens",
})<{
  odysseyDesignTokens: DesignTokens;
}>(({ odysseyDesignTokens }) => {
  return {
    alignItems: "center",
    display: "flex",
    insetBlockEnd: 0,
    insetBlockStart: 0,
    insetInlineEnd: "25px", // This 25px is used to align with MUI's default chip positioning logic.
    insetInlineStart: "4px",
    marginInlineStart: odysseyDesignTokens.BorderWidthMain,
    opacity: 1,
    pointerEvents: "none",
    position: "absolute",
  };
});

const NonInteractiveIcon = styled(CloseCircleFilledIcon, {
  shouldForwardProp: (prop) => prop !== "odysseyDesignTokens",
})<{
  odysseyDesignTokens: DesignTokens;
}>(({ odysseyDesignTokens }) => ({
  fontSize: "1em",
  marginBlockEnd: "-1px",
  marginInlineEnd: `-${odysseyDesignTokens.Spacing1}`,
  marginInlineStart: odysseyDesignTokens.Spacing2,
}));

const ChipsInnerContainer = styled(MuiBox, {
  shouldForwardProp: (prop) =>
    prop !== "odysseyDesignTokens" && prop !== "isVisible",
})<{
  isVisible?: boolean;
  odysseyDesignTokens: DesignTokens;
}>(({ isVisible, odysseyDesignTokens }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: odysseyDesignTokens.Spacing1,
  marginBlock: `-${odysseyDesignTokens.Spacing2}`,
  marginInlineEnd: odysseyDesignTokens.Spacing1,
  minHeight: odysseyDesignTokens.Spacing6,
  opacity: isVisible ? 1 : 0,
  pointerEvents: "none",
}));

export type SelectValueType<HasMultipleChoices> =
  HasMultipleChoices extends true ? string[] : string;

export type SelectProps<
  Value extends SelectValueType<HasMultipleChoices>,
  HasMultipleChoices extends boolean,
> = {
  /**
   * The default value. Use when the component is not controlled.
   */
  defaultValue?: MuiSelectProps<Value>["defaultValue"];
  /**
   * If `true`, the Select allows multiple options to be selected simultaneously.
   */
  hasMultipleChoices?: HasMultipleChoices;
  /**
   * Ref attached to the underlying <select> element.
   */
  inputRef?: React.RefObject<FocusHandle>;
  /**
   * @deprecated Use `hasMultipleChoices` instead.
   */
  isMultiSelect?: HasMultipleChoices;
  /**
   * The label text for the Select
   */
  label: string;
  /**
   * Called when the Select loses focus.
   */
  onBlur?: MuiSelectProps<Value>["onBlur"];
  /**
   * Called when the selected value changes.
   */
  onChange?: MuiSelectProps<Value>["onChange"];
  /**
   * Called when the Select gains focus.
   */
  onFocus?: MuiSelectProps<Value>["onFocus"];
  /**
   * The options for the Select
   */
  options: (string | SelectOption)[];
  /**
   * The value or values selected in the Select
   */
  value?: Value;
} & Pick<
  FieldComponentProps,
  | "errorMessage"
  | "errorMessageList"
  | "hint"
  | "HintLinkComponent"
  | "id"
  | "isDisabled"
  | "isFullWidth"
  | "isOptional"
  | "isReadOnly"
  | "name"
> &
  Pick<HtmlProps, "ariaDescribedBy" | "testId" | "translate">;

type SelectRenderProps = Partial<
  Pick<FieldComponentRenderProps, "ariaDescribedBy" | "errorMessageElementId">
> &
  Pick<FieldComponentRenderProps, "id" | "labelElementId">;

/**
 * Options in Odyssey <Select> are passed as an array, which can contain any combination of the following:
 *   - string —
 *     A simple string. The string will be both the text and the value of the resulting option. <option value="string">string</option>
 *
 *   - { text: string } —
 *     Same as above, but the string is contained within an object.
 *     <option value="text">text</option>
 *
 *   - { text: string, value: string } —
 *     The option text will be text, and the option value will be value.
 *     <option value="value">text</option>
 *
 *   - { text: string, type: "heading" } — Used to display a group heading with the text
 */

const { CONTROLLED } = ComponentControlledState;
/**
 * A form field that lets users choose one or more options from a dropdown list. Supports single and multi-select modes, grouped options, and controlled or uncontrolled usage.
 */
const Select = <
  Value extends SelectValueType<HasMultipleChoices>,
  HasMultipleChoices extends boolean,
>({
  ariaDescribedBy,
  defaultValue,
  errorMessage,
  errorMessageList,
  hasMultipleChoices: hasMultipleChoicesProp,
  hint,
  HintLinkComponent,
  id: idOverride,
  inputRef,
  isDisabled = false,
  isFullWidth = false,
  isMultiSelect,
  isOptional = false,
  isReadOnly = false,
  label,
  name: nameOverride,
  onBlur,
  onChange: onChangeProp,
  onFocus,
  options,
  testId,
  translate,
  value,
}: SelectProps<Value, HasMultipleChoices>) => {
  const selectRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  const hasMultipleChoices = useMemo(
    () =>
      hasMultipleChoicesProp === undefined
        ? isMultiSelect
        : hasMultipleChoicesProp,
    [hasMultipleChoicesProp, isMultiSelect],
  );

  const controlledStateRef = useRef(
    getControlState({
      controlledValue: value,
      uncontrolledValue: defaultValue,
    }),
  );
  const [internalSelectedValues, setInternalSelectedValues] = useState(
    controlledStateRef.current === CONTROLLED ? value : defaultValue,
  );

  const localInputRef = useRef<HTMLSelectElement>(null);
  const { t } = useTranslation();
  const odysseyDesignTokens = useOdysseyDesignTokens();

  const [menuPaperMinWidth, setMenuPaperMinWidth] = useState<
    number | undefined
  >(undefined);

  // MUI measures anchorElement.clientWidth (excludes border) for the paper's minWidth, making the paper ~2px narrower than the field. Capturing offsetWidth (includes border) on open keeps both edges flush with the field.
  const handleMenuOpen = useCallback(() => {
    const anchor = selectRef.current?.parentNode as HTMLElement | null;
    if (anchor) {
      setMenuPaperMinWidth(anchor.offsetWidth);
    }
  }, []);

  useImperativeHandle(inputRef, () => {
    return {
      focus: () => {
        localInputRef.current?.focus();
      },
    };
  }, []);

  useEffect(() => {
    if (controlledStateRef.current === CONTROLLED) {
      setInternalSelectedValues(value);
    }
  }, [value]);

  const inputValues = useInputValues({
    defaultValue,
    value,
    controlState: controlledStateRef.current,
  });

  const onChange = useCallback<NonNullable<MuiSelectProps<Value>["onChange"]>>(
    (event, child) => {
      if (isDisabled || isReadOnly) {
        event.preventDefault();
      } else {
        const {
          target: { value },
        } = event;
        if (controlledStateRef.current !== CONTROLLED) {
          setInternalSelectedValues(
            (typeof value === "string" && hasMultipleChoices
              ? value.split(",")
              : value) as Value,
          );
        }
        onChangeProp?.(event, child);
      }
    },
    [hasMultipleChoices, isDisabled, onChangeProp, isReadOnly],
  );
  // Normalize the options array to accommodate the various data types that might be passed
  const [normalizedOptions, normalizedOptionsMap] = useMemo(() => {
    const normalizedOptions = options.map((option) => {
      if (typeof option === "object") {
        /**
         * If the value of `option?.value is an empty string, we need to make sure that we set an empty string to `value` in the normalized option so that the select component can potentially set it as the selected one in the text input
         */
        const value =
          option?.value === "" ? option.value : option.value || option.text;
        return {
          ariaLabel: option.ariaLabel,
          text: option.text,
          value,
          type: option.type === "heading" ? "heading" : "option",
          lang: option.language,
        };
      }

      return { text: option, value: option, type: "option" };
    });

    const normalizedOptionsMap = new Map(
      normalizedOptions.map((option) => [option.value, option]),
    );
    return [normalizedOptions, normalizedOptionsMap];
  }, [options]);

  const removeSelectedValue = useCallback(
    (selectedValue: string) => {
      if (Array.isArray(internalSelectedValues)) {
        const newValue = internalSelectedValues.filter(
          (internalSelectedValue) => internalSelectedValue !== selectedValue,
        );

        const syntheticEvent = {
          target: { value: newValue },
        } as SelectChangeEvent<Value>;

        onChange(syntheticEvent, null);
      }
    },
    [internalSelectedValues, onChange],
  );

  const Chips = useCallback(
    ({
      ariaLabel,
      isDismissable,
      isVisible,
    }: {
      ariaLabel?: string;
      isDismissable: boolean;
      isVisible?: boolean;
    }) => {
      const stopPropagation = (event: React.MouseEvent<SVGSVGElement>) =>
        event.stopPropagation();

      const hasNonInteractiveIcon =
        !isDismissable &&
        !isVisible &&
        controlledStateRef.current === CONTROLLED &&
        hasMultipleChoices;

      return (
        Array.isArray(internalSelectedValues) && (
          <ChipsInnerContainer
            aria-label={ariaLabel}
            isVisible={isVisible}
            odysseyDesignTokens={odysseyDesignTokens}
            role="list"
          >
            {internalSelectedValues.map(
              (item) =>
                item?.length > 0 && (
                  <MuiChip
                    deleteIcon={
                      <CloseCircleFilledIcon
                        // We need to stop event propagation on mouse down to prevent the deletion from being blocked by the Select list opening, and also ensure that the pointerEvent is registered even when the parent's are not
                        onMouseDown={stopPropagation}
                        sx={{ pointerEvents: "auto" }}
                      />
                    }
                    key={item}
                    label={
                      <>
                        {normalizedOptionsMap.get(item)?.text}
                        {hasNonInteractiveIcon && (
                          <NonInteractiveIcon
                            odysseyDesignTokens={odysseyDesignTokens}
                          />
                        )}
                      </>
                    }
                    onDelete={
                      isDismissable && controlledStateRef.current === CONTROLLED
                        ? () => removeSelectedValue(item)
                        : undefined
                    }
                    role="listitem"
                    tabIndex={-1}
                  />
                ),
            )}
          </ChipsInnerContainer>
        )
      );
    },
    [
      controlledStateRef,
      hasMultipleChoices,
      internalSelectedValues,
      odysseyDesignTokens,
      removeSelectedValue,
      normalizedOptionsMap,
    ],
  );

  // Convert the options into the ReactNode children that will populate the <Select>
  const renderedOptions = useMemo(
    () =>
      normalizedOptions.map((option, index) => {
        if (option.type === "heading") {
          return (
            <ListSubheader key={option.text}> {option.text} </ListSubheader>
          );
        }

        const isSelected = hasMultipleChoices
          ? internalSelectedValues?.includes(option.value)
          : internalSelectedValues === option.value;

        return (
          <MuiMenuItem
            aria-label={option.ariaLabel}
            data-empty={!option.text}
            key={normalizedKey(option.text, index.toString())}
            lang={option.lang}
            selected={isSelected}
            value={option.value}
          >
            {hasMultipleChoices && <MuiCheckbox checked={isSelected} />}
            {option.text}
            {!hasMultipleChoices && internalSelectedValues === option.value && (
              <ListItemSecondaryAction>
                <CheckIcon />
              </ListItemSecondaryAction>
            )}
          </MuiMenuItem>
        );
      }),
    [hasMultipleChoices, normalizedOptions, internalSelectedValues],
  );

  const renderValue = useCallback(
    (value: Value) => Array.isArray(value) && <Chips isDismissable={false} />,
    [Chips],
  );

  const renderFieldComponent = useCallback(
    ({
      ariaDescribedBy,
      errorMessageElementId,
      id,
      labelElementId,
    }: SelectRenderProps) => (
      <SelectContainer>
        <MuiSelect
          {...inputValues}
          aria-describedby={ariaDescribedBy}
          aria-errormessage={errorMessageElementId}
          disabled={isDisabled}
          displayEmpty
          id={id}
          inputProps={{
            "data-se": testId,
            "aria-disabled": isDisabled,
            "aria-readonly": isReadOnly,
            readOnly: isReadOnly,
          }}
          inputRef={(el: HTMLInputElement | HTMLTextAreaElement | null) => {
            if (localInputRef.current !== el) {
              (localInputRef as React.MutableRefObject<typeof el>).current = el;
            }
            selectRef.current = el;
          }}
          labelId={labelElementId}
          MenuProps={{
            PaperProps:
              menuPaperMinWidth !== undefined
                ? { style: { minWidth: menuPaperMinWidth } }
                : undefined,
            sx: {
              ".MuiPaper-root": {
                maxHeight: "50vh",
              },
            },
          }}
          multiple={hasMultipleChoices}
          name={nameOverride ?? id}
          onBlur={onBlur}
          onChange={onChange}
          onFocus={onFocus}
          onOpen={handleMenuOpen}
          renderValue={hasMultipleChoices ? renderValue : undefined}
          translate={translate}
        >
          {renderedOptions}
        </MuiSelect>
        {hasMultipleChoices && (
          <>
            <ChipsPositioningContainer
              odysseyDesignTokens={odysseyDesignTokens}
            >
              <Chips
                ariaLabel={t("select.selectedoptions.arialabel")}
                isDismissable={!isReadOnly && !isDisabled}
                isVisible
              />
            </ChipsPositioningContainer>
          </>
        )}
      </SelectContainer>
    ),
    [
      Chips,
      inputValues,
      handleMenuOpen,
      hasMultipleChoices,
      isDisabled,
      isReadOnly,
      menuPaperMinWidth,
      nameOverride,
      odysseyDesignTokens,
      onBlur,
      onChange,
      onFocus,
      renderedOptions,
      renderValue,
      t,
      testId,
      translate,
    ],
  );

  return (
    <Field
      ariaDescribedBy={ariaDescribedBy}
      errorMessage={errorMessage}
      errorMessageList={errorMessageList}
      fieldType="single"
      hasVisibleLabel
      hint={hint}
      HintLinkComponent={HintLinkComponent}
      id={idOverride}
      isDisabled={isDisabled}
      isFullWidth={isFullWidth}
      isOptional={isOptional}
      isReadOnly={isReadOnly}
      label={label}
      renderFieldComponent={renderFieldComponent}
    />
  );
};

const MemoizedSelect = memo(Select);
MemoizedSelect.displayName = "Select";

export { MemoizedSelect as Select };
