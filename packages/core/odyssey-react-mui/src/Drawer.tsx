/*!
 * Copyright (c) 2024-present, Okta, Inc. and/or its affiliates. All rights reserved.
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
  Drawer as MuiDrawer,
  DrawerProps as MuiDrawerProps,
} from "@mui/material";
import { buttonClasses } from "@mui/material/Button";
import { useTheme } from "@mui/material/styles";
import { typographyClasses } from "@mui/material/Typography";
import {
  memo,
  ReactElement,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { HtmlProps } from "./HtmlProps.js";

import { Button, ButtonProps } from "./Buttons/Button.js";
import { FullScreenOverlay } from "./FullScreenOverlay.js";
import { useTranslation } from "./i18n.generated/i18n.js";
import { CloseIcon } from "./icons.generated/index.js";
import {
  DesignTokens,
  useOdysseyDesignTokens,
} from "./OdysseyDesignTokensContext.js";
import { Heading5 } from "./Typography.js";
import { useStackedBackdropProps } from "./useStackedBackdropProps.js";

type MuiOnCloseEvent = Parameters<Required<MuiDrawerProps>["onClose"]>[0];
type MuiOnCloseReason = Parameters<Required<MuiDrawerProps>["onClose"]>[1];
export type DrawerOnCloseReason = MuiOnCloseReason | "closeButtonClick";

export const variantValues = ["temporary", "persistent"] as const;

export type DrawerProps = {
  /**
   * The content of the Drawer. May be a `string` or any other `ReactNode` or array of `ReactNode`s.
   */
  children?: ReactNode;
  /**
   * If `true`, the drawer is visible.
   */
  isOpen?: boolean;
  /**
   * Called when the drawer is dismissed. Receives the event and the reason for closing.
   */
  onClose: (event: MuiOnCloseEvent, reason: DrawerOnCloseReason) => void;
  /**
   * An optional Button object to be situated in the Drawer footer. Should almost always be of variant `primary`.
   */
  primaryCallToActionComponent?: ReactElement<typeof Button>;
  /**
   * An optional Button object to be situated in the Drawer footer, alongside the `callToActionPrimaryComponent`.
   */
  secondaryCallToActionComponent?: ReactElement<typeof Button>;
  /**
   * An optional Button object to be situated in the Drawer footer, alongside the other two `callToAction` components.
   */
  tertiaryCallToActionComponent?: ReactElement<typeof Button>;
  /**
   * Heading text displayed at the top of the drawer.
   */
  title?: string;
  /**
   * Controls how the Drawer positions relative to page content.
   * - If `'temporary'`, overlays content and dismisses when the user clicks the backdrop.
   * - If `'persistent'`, pushes the page layout to the side and stays open until explicitly closed.
   *
   * A `'temporary'` Drawer spans the full viewport width at 400 pixels and below. A `'persistent'` Drawer keeps its width of about 360 pixels at every viewport size.
   * @default "temporary"
   */
  variant?: (typeof variantValues)[number];
} & Pick<HtmlProps, "ariaLabel" | "testId" | "translate"> &
  (
    | {
        /**
         * If `true`, renders divider lines separating the header, content, and footer sections.
         * @default false
         */
        hasDividers?: never;
        /**
         * @deprecated use `hasDividers` instead.
         *
         * If `true`, shows divider lines separating header, content, and footer. Use `hasDividers` instead.
         * @default false
         */
        showDividers: boolean;
      }
    | {
        /**
         * If `true`, renders divider lines separating the header, content, and footer sections.
         * @default false
         */
        hasDividers: boolean;
        /**
         * @deprecated use `hasDividers` instead.
         *
         * If `true`, shows divider lines separating header, content, and footer. Use `hasDividers` instead.
         * @default false
         */
        showDividers?: never;
      }
  );

type DrawerStyleProps = {
  hasDividers: boolean;
  odysseyDesignTokens: DesignTokens;
};

const DrawerHeader = styled("div", {
  shouldForwardProp: (prop) =>
    prop !== "odysseyDesignTokens" && prop !== "hasDividers",
})<DrawerStyleProps>`
  grid-area: header;
  position: sticky;
  top: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0;
  padding: ${({ odysseyDesignTokens }) => odysseyDesignTokens.Spacing4}
    ${({ odysseyDesignTokens }) => odysseyDesignTokens.Spacing5};
  color: ${({ odysseyDesignTokens }) => odysseyDesignTokens.HueNeutral900};
  background-color: ${({ odysseyDesignTokens }) =>
    odysseyDesignTokens.HueNeutralWhite};
  border-bottom: ${({ hasDividers, odysseyDesignTokens }) =>
    hasDividers ? `1px solid ${odysseyDesignTokens.HueNeutral200}` : "none"};
  /* Target the MUI classes, not the tag. Odyssey Typography and Button accept
     no className, so these styles cannot move onto the components themselves,
     and a tag selector stops applying after a change of heading level. */
  & > .${typographyClasses.root} {
    margin-bottom: 0;
    min-width: 0;
  }
  & > .${buttonClasses.root} {
    flex-shrink: 0;
  }
`;

const DrawerContentWrapper = styled("div", {
  shouldForwardProp: (prop) => prop !== "odysseyDesignTokens",
})<{
  odysseyDesignTokens: DesignTokens;
}>({
  display: "grid",
  gridTemplateAreas: `
    "header"
    "content"
    "footer"
  `,
  gridTemplateRows: "auto 1fr auto",
  overflow: "hidden",
});

const DrawerContent = styled("div", {
  shouldForwardProp: (prop) =>
    prop !== "odysseyDesignTokens" && prop !== "hasDividers",
})<DrawerStyleProps>`
  grid-area: content;
  overflow-y: auto;
  padding: ${({ hasDividers, odysseyDesignTokens }) =>
    hasDividers
      ? `${odysseyDesignTokens.Spacing5}`
      : `0 ${odysseyDesignTokens.Spacing5}`};
`;

const DrawerFooter = styled("div", {
  shouldForwardProp: (prop) =>
    prop !== "odysseyDesignTokens" && prop !== "hasDividers",
})<DrawerStyleProps>`
  grid-area: footer;
  position: sticky;
  bottom: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  align-content: center;
  row-gap: ${({ odysseyDesignTokens }) => odysseyDesignTokens.Spacing2};
  padding: ${({ odysseyDesignTokens }) => odysseyDesignTokens.Spacing4};
  border-top: ${({ hasDividers, odysseyDesignTokens }) =>
    hasDividers ? `1px solid ${odysseyDesignTokens.HueNeutral200}` : "none"};
  background-color: ${({ odysseyDesignTokens }) =>
    odysseyDesignTokens.HueNeutralWhite};
`;

/**
 * A panel that slides in from the edge of the screen to display supplementary content or actions without navigating away from the current page.
 */
const Drawer = ({
  ariaLabel,
  children,
  hasDividers: hasDividersProp = false,
  isOpen,
  onClose,
  primaryCallToActionComponent,
  secondaryCallToActionComponent,
  showDividers = false,
  tertiaryCallToActionComponent,
  testId,
  title,
  translate,
  variant = "temporary",
}: DrawerProps) => {
  const [isContentScrollable, setIsContentScrollable] = useState(false);
  const drawerContentRef = useRef<HTMLDivElement>(null);
  const odysseyDesignTokens = useOdysseyDesignTokens();

  const hasDividers = hasDividersProp || showDividers;

  //If RTL is set in the theme, align the drawer on the left side of the screen, uses right by default.
  const { i18n, t } = useTranslation();
  const anchorDirection = i18n.dir() === "rtl" ? "left" : "right";

  useEffect(() => {
    let frameId: number;

    const handleContentScroll = () => {
      const drawerContentElement = drawerContentRef.current;
      if (drawerContentElement) {
        cancelAnimationFrame(frameId);
        setIsContentScrollable(
          drawerContentElement.scrollHeight > drawerContentElement.clientHeight,
        );
      }
      frameId = requestAnimationFrame(handleContentScroll);
    };

    if (isOpen) {
      frameId = requestAnimationFrame(handleContentScroll);
    }

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [isOpen]);

  const dividersVisible = useMemo(() => {
    return hasDividers || isContentScrollable;
  }, [hasDividers, isContentScrollable]);

  const hasFooter = useMemo(
    () =>
      primaryCallToActionComponent ||
      secondaryCallToActionComponent ||
      tertiaryCallToActionComponent,
    [
      primaryCallToActionComponent,
      secondaryCallToActionComponent,
      tertiaryCallToActionComponent,
    ],
  );

  const handleCloseButtonClick = useCallback<
    NonNullable<ButtonProps["onClick"]>
  >((event) => onClose(event, "closeButtonClick"), [onClose]);

  const muiTheme = useTheme();

  const stackedBackdropProps = useStackedBackdropProps({
    isOpen: Boolean(isOpen) && variant === "temporary",
    layer: muiTheme.zIndex.drawer,
  });

  const slotProps = useMemo<MuiDrawerProps["slotProps"]>(
    () => ({ backdrop: stackedBackdropProps }),
    [stackedBackdropProps],
  );

  const muiDrawerComponent = useMemo(
    () => (
      <MuiDrawer
        anchor={anchorDirection}
        data-se={testId}
        onClose={onClose}
        open={isOpen}
        // MUI only consumes `slotProps` for a temporary Drawer, where it goes to the Modal. For any other variant MUI spreads its leftover props onto a plain `div`, and React warns about the unknown DOM prop even when its value is `undefined`, so leave the prop out. Only a temporary Drawer has a backdrop, so nothing is lost.
        {...(variant === "temporary" && { slotProps })}
        sx={{
          //Overrides default MUI inline style
          ...(variant === "persistent" && {
            "& .MuiDrawer-paper": {
              transition: "none",
            },
          }),
        }}
        variant={variant}
      >
        <DrawerContentWrapper odysseyDesignTokens={odysseyDesignTokens}>
          <DrawerHeader
            hasDividers={dividersVisible}
            odysseyDesignTokens={odysseyDesignTokens}
            translate={translate}
          >
            <Heading5 overflowWrap="anywhere">{title}</Heading5>
            <Button
              ariaLabel={ariaLabel || t("close.text")}
              onClick={handleCloseButtonClick}
              size="small"
              startIcon={<CloseIcon />}
              variant="floating"
            />
          </DrawerHeader>
          <DrawerContent
            {...(isContentScrollable && {
              //Sets tabIndex on content element if scrollable so content is easier to navigate with the keyboard
              tabIndex: 0,
            })}
            hasDividers={dividersVisible}
            odysseyDesignTokens={odysseyDesignTokens}
            ref={drawerContentRef}
          >
            {children}
          </DrawerContent>
          {hasFooter && (
            <DrawerFooter
              hasDividers={dividersVisible}
              odysseyDesignTokens={odysseyDesignTokens}
            >
              {tertiaryCallToActionComponent}
              {secondaryCallToActionComponent}
              {primaryCallToActionComponent}
            </DrawerFooter>
          )}
        </DrawerContentWrapper>
      </MuiDrawer>
    ),
    [
      anchorDirection,
      ariaLabel,
      children,
      dividersVisible,
      handleCloseButtonClick,
      hasFooter,
      isContentScrollable,
      isOpen,
      odysseyDesignTokens,
      onClose,
      primaryCallToActionComponent,
      secondaryCallToActionComponent,
      slotProps,
      t,
      tertiaryCallToActionComponent,
      testId,
      title,
      translate,
      variant,
    ],
  );

  return variant === "temporary" ? (
    <FullScreenOverlay>{muiDrawerComponent}</FullScreenOverlay>
  ) : (
    muiDrawerComponent
  );
};

const MemoizedDrawer = memo(Drawer);
MemoizedDrawer.displayName = "Drawer";

export { MemoizedDrawer as Drawer };
