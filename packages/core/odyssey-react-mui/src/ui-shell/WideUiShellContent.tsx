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
import { memo, useRef } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { useHasActiveFullscreen } from "../fullscreen/useFullscreen.js";
import {
  type DesignTokens,
  useOdysseyDesignTokens,
} from "../OdysseyDesignTokensContext.js";
import { AppSwitcher } from "./AppSwitcher/AppSwitcher.js";
import { AppSwitcherAppIconData } from "./AppSwitcher/AppSwitcherApp.js";
import { InnerAppContainer } from "./InnerAppContainer.js";
import { SideNav } from "./SideNav/SideNav.js";
import { SkipToContent } from "./SkipToContent.js";
import { TopNav } from "./TopNav/TopNav.js";
import { UiShellAppBanners } from "./UiShellAppBanners.js";
import {
  TURN_OFF_APP_SWITCHER,
  UiShellContentProps,
  UiShellNavComponentProps,
} from "./uiShellContentTypes.js";
import { UiShellColors, useUiShellContext } from "./UiShellProvider.js";
import { emptySideNavItems } from "./uiShellSharedConstants.js";
import { useFullscreenChromeCollapse } from "./useFullscreenChromeCollapse.js";
import { useMatchAppElementToUiShellAppArea } from "./useMatchAppElementToUiShellAppArea.js";
import { useScrollState } from "./useScrollState.js";

const appSwitcherDefaultAppIcons = [] satisfies AppSwitcherAppIconData[];

const StyledAppContainer = styled("div", {
  shouldForwardProp: (prop) =>
    prop !== "appBackgroundColor" && prop !== "odysseyDesignTokens",
})<{
  appBackgroundColor?: UiShellColors["appBackgroundColor"];
}>(({ appBackgroundColor }) => ({
  backgroundColor: appBackgroundColor,
  gridArea: "app-content",
  position: "relative",
}));

const StyledAppSwitcherContainer = styled("div")({
  gridArea: "app-switcher",
});

const StyledBannersContainer = styled("div")({
  gridArea: "banners",
});

const StyledSideNavContainer = styled("div")({
  gridArea: "side-nav",
});

const StyledShellContainer = styled("div", {
  shouldForwardProp: (prop) => prop !== "odysseyDesignTokens",
})<{
  odysseyDesignTokens: DesignTokens;
}>(({ odysseyDesignTokens }) => ({
  backgroundColor: odysseyDesignTokens.HueNeutral50,
  display: "grid",
  gridGap: 0,
  gridTemplateAreas: `
    "banners banners banners"
    "app-switcher side-nav top-nav"
    "app-switcher side-nav app-content"
  `,
  gridTemplateColumns: "auto auto 1fr",
  gridTemplateRows: "auto auto 1fr",
  height: "100vh",
  width: "100vw",
}));

const StyledTopNavContainer = styled("div")({
  gridArea: "top-nav",
});

export type WideUiShellContentProps = UiShellNavComponentProps &
  UiShellContentProps;

/**
 * Our new Unified Platform UI Shell.
 *
 * This includes the top and side navigation as well as the footer and provides a spot for your app to render into.
 *
 * If an error occurs, this will revert to only showing the app.
 */
const WideUiShellContent = ({
  appElement,
  appElementScrollingMode,
  appSwitcherProps,
  hasStandardAppContentPadding = true,
  hasSideNavProps,
  initialVisibleSections = ["TopNav", "SideNav", "AppSwitcher"],
  onError = console.error,
  optionalComponents,
  sideNavProps,
  topNavProps,
}: WideUiShellContentProps) => {
  const odysseyDesignTokens = useOdysseyDesignTokens();
  const uiShellContext = useUiShellContext();
  const hasActiveFullscreen = useHasActiveFullscreen();

  const { isContentScrolled } = useScrollState(appElement);

  const appSwitcherContainerRef = useRef<HTMLDivElement>(null);
  const bannersContainerRef = useRef<HTMLDivElement>(null);
  const sideNavContainerRef = useRef<HTMLDivElement>(null);
  const topNavContainerRef = useRef<HTMLDivElement>(null);
  const uiShellAppAreaRef = useRef<HTMLDivElement>(null);

  const { isChromeHidden: isAppSwitcherHidden } = useFullscreenChromeCollapse({
    chromeElementRef: appSwitcherContainerRef,
    collapsedDimension: "width",
    isCollapsed: hasActiveFullscreen,
  });

  const { isChromeHidden: isBannersHidden } = useFullscreenChromeCollapse({
    chromeElementRef: bannersContainerRef,
    collapsedDimension: "height",
    isCollapsed: hasActiveFullscreen,
  });

  const { isChromeHidden: isSideNavHidden } = useFullscreenChromeCollapse({
    chromeElementRef: sideNavContainerRef,
    collapsedDimension: "width",
    isCollapsed: hasActiveFullscreen,
  });

  const { isChromeHidden: isTopNavHidden } = useFullscreenChromeCollapse({
    chromeElementRef: topNavContainerRef,
    collapsedDimension: "height",
    isCollapsed: hasActiveFullscreen,
  });

  const { parentContainerRef } = useMatchAppElementToUiShellAppArea({
    appElement,
    appElementScrollingMode,
    paddingMode: hasStandardAppContentPadding ? "comfortable" : "none",
    uiShellAppAreaRef,
    uiShellResizableRefs: [
      sideNavContainerRef,
      topNavContainerRef,
      uiShellAppAreaRef,
    ],
  });

  return (
    <StyledShellContainer
      odysseyDesignTokens={odysseyDesignTokens}
      ref={parentContainerRef}
    >
      <SkipToContent appElement={appElement} />

      <StyledBannersContainer
        hidden={isBannersHidden}
        ref={bannersContainerRef}
      >
        <UiShellAppBanners />
        {optionalComponents?.banners}
      </StyledBannersContainer>

      <StyledAppSwitcherContainer
        hidden={isAppSwitcherHidden}
        ref={appSwitcherContainerRef}
      >
        {
          /* If AppSwitcher should be initially visible and we have not yet received props, render AppSwitcher in the loading state */
          initialVisibleSections?.includes("AppSwitcher") &&
            !appSwitcherProps && (
              <ErrorBoundary fallback={null} onError={onError}>
                <AppSwitcher
                  appIcons={appSwitcherDefaultAppIcons}
                  isLoading
                  selectedAppName=""
                />
              </ErrorBoundary>
            )
        }

        {appSwitcherProps && appSwitcherProps !== TURN_OFF_APP_SWITCHER && (
          <ErrorBoundary fallback={null} onError={onError}>
            <AppSwitcher {...appSwitcherProps} />
          </ErrorBoundary>
        )}
      </StyledAppSwitcherContainer>

      <StyledSideNavContainer
        hidden={isSideNavHidden}
        ref={sideNavContainerRef}
      >
        {
          /* If SideNav should be initially visible and we have not yet received props, render SideNav with minimal inputs */
          initialVisibleSections?.includes("SideNav") && !hasSideNavProps && (
            <ErrorBoundary fallback={null} onError={onError}>
              <SideNav isLoading sideNavItems={emptySideNavItems} />
            </ErrorBoundary>
          )
        }

        {hasSideNavProps && sideNavProps && (
          <ErrorBoundary fallback={null} onError={onError}>
            <SideNav
              {...{
                ...sideNavProps,
                ...(sideNavProps.hasCustomFooter &&
                optionalComponents?.sideNavFooter
                  ? {
                      footerComponent: optionalComponents.sideNavFooter,
                      footerItems: undefined,
                      hasCustomFooter: sideNavProps.hasCustomFooter,
                    }
                  : {
                      footerItems: sideNavProps.footerItems,
                      hasCustomFooter: false,
                    }),
              }}
            />
          </ErrorBoundary>
        )}
      </StyledSideNavContainer>

      <StyledTopNavContainer hidden={isTopNavHidden} ref={topNavContainerRef}>
        {
          /* If TopNav should be initially visible and we have not yet received props, render Topnav with minimal inputs */
          initialVisibleSections?.includes("TopNav") &&
            topNavProps === undefined && (
              <ErrorBoundary fallback={null} onError={onError}>
                <TopNav
                  leftSideComponent={optionalComponents?.topNavLeftSide}
                  rightSideComponent={optionalComponents?.topNavRightSide}
                />
              </ErrorBoundary>
            )
        }

        {topNavProps && (
          <ErrorBoundary fallback={null} onError={onError}>
            <TopNav
              {...topNavProps}
              leftSideComponent={optionalComponents?.topNavLeftSide}
              rightSideComponent={optionalComponents?.topNavRightSide}
            />
          </ErrorBoundary>
        )}
      </StyledTopNavContainer>

      <StyledAppContainer
        appBackgroundColor={uiShellContext?.appBackgroundColor}
        ref={uiShellAppAreaRef}
        tabIndex={0}
      >
        <InnerAppContainer isContentScrolled={isContentScrolled} />
      </StyledAppContainer>
    </StyledShellContainer>
  );
};

const MemoizedWideUiShellContent = memo(WideUiShellContent);
MemoizedWideUiShellContent.displayName = "WideUiShellContent";

export { MemoizedWideUiShellContent as WideUiShellContent };
