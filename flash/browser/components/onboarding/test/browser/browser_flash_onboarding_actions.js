/* Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

const { SpecialMessageActions } = ChromeUtils.importESModule(
  "resource://messaging-system/lib/SpecialMessageActions.sys.mjs"
);
const { LightweightThemeManager } = ChromeUtils.importESModule(
  "resource://gre/modules/LightweightThemeManager.sys.mjs"
);
const {
  FlashThemeColors,
  FLASH_THEME_COLOR_PREF,
  FLASH_THEME_ID,
  FLASH_THEME_MODE_PREF,
} = ChromeUtils.importESModule(
  "resource:///modules/FlashThemeColors.sys.mjs"
);

const NOVA_PREF = "browser.nova.enabled";
const BROWSER_STYLE_PREF = "browser.theme.flash.browserStyle";
const TREE_TABS_PREF = "browser.tabs.verticalTabs.tree.enabled";
const VERTICAL_TABS_PREF = "sidebar.verticalTabs";
const TABBAR_POSITION_PREF = "browser.tabs.toolbarposition";
const UIDENSITY_PREF = "browser.uidensity";
const PRIVACY_PREF = "flash.blocker.enabled";
const SUPERNOVA_PREF = "userChrome.tab.supernova_like_contextline";

const { FlashBrowserStyle } = ChromeUtils.importESModule(
  "resource:///modules/FlashBrowserStyle.sys.mjs"
);

const ACTION_PREFS = [
  NOVA_PREF,
  BROWSER_STYLE_PREF,
  TREE_TABS_PREF,
  VERTICAL_TABS_PREF,
  TABBAR_POSITION_PREF,
  UIDENSITY_PREF,
  PRIVACY_PREF,
  SUPERNOVA_PREF,
  FLASH_THEME_MODE_PREF,
  FLASH_THEME_COLOR_PREF,
  ...Object.keys(FlashBrowserStyle.PHOTON_PRESET),
];

const FLASH_SCREEN_IDS = [
  "AW_FLASH_WELCOME",
  "AW_FLASH_IMPORT",
  "AW_FLASH_STYLE",
  "AW_FLASH_THEME_COLOR",
  "AW_FLASH_TABS",
  "AW_FLASH_PRIVACY",
  "AW_FLASH_DEFAULT_BROWSER",
  "AW_FLASH_FINISH",
];

const FLASH_COLOR_IDS = [
  "default",
  "smoke",
  "ash",
  "sun",
  "spark",
  "flame",
  "flare",
  "lavender",
  "dusk",
  "lagoon",
  "tide",
  "pine",
];

function clearUserPrefs(prefNames) {
  for (const prefName of prefNames) {
    if (Services.prefs.prefHasUserValue(prefName)) {
      Services.prefs.clearUserPref(prefName);
    }
  }
}

async function runFlashAction(action, value) {
  await SpecialMessageActions.handleAction(
    {
      type: "FLASH_ONBOARDING",
      data: { action, value },
    },
    gBrowser.selectedBrowser
  );
}

registerCleanupFunction(() => {
  clearUserPrefs(ACTION_PREFS);
  FlashBrowserStyle.applyStockStyle();
  FlashThemeColors.clear();
});

add_task(
  async function test_flash_onboarding_actions_write_expected_prefs() {
    clearUserPrefs(ACTION_PREFS);
    FlashBrowserStyle.applyStockStyle();
    FlashThemeColors.clear();

    try {
      Services.prefs.setBoolPref(NOVA_PREF, false);
      FlashBrowserStyle.applyPhotonStyle();

      await runFlashAction("style", "nova");
      Assert.equal(
        Services.prefs.getBoolPref(NOVA_PREF),
        true,
        "Nova turns on"
      );
      Assert.equal(
        Services.prefs.getStringPref(BROWSER_STYLE_PREF),
        "nova",
        "Nova records the browser style"
      );
      Assert.equal(
        Services.prefs.getBoolPref("userChrome.tab.lepton_like_padding"),
        false,
        "Nova restores the stock tab style defaults"
      );
      Assert.ok(
        !Services.prefs.prefHasUserValue("userChrome.tab.lepton_like_padding"),
        "Nova does not write customization values"
      );
      Assert.ok(
        !Services.prefs.prefHasUserValue(SUPERNOVA_PREF),
        "Nova does not write the Supernova Lepton pref"
      );

      await runFlashAction("style", "photon");
      Assert.equal(
        Services.prefs.getBoolPref(NOVA_PREF),
        false,
        "Photon turns Nova off"
      );
      Assert.equal(
        Services.prefs.getStringPref(BROWSER_STYLE_PREF),
        "photon",
        "Photon records the browser style"
      );
      Assert.equal(
        Services.prefs.getBoolPref("userChrome.tab.photon_like_contextline"),
        true,
        "Photon applies the Photon style defaults"
      );
      Assert.ok(
        !Services.prefs.prefHasUserValue(
          "userChrome.tab.photon_like_contextline"
        ),
        "Photon does not write customization values"
      );
      Assert.ok(
        !Services.prefs.prefHasUserValue(SUPERNOVA_PREF),
        "Photon does not write the Supernova Lepton pref"
      );

      await runFlashAction("style", "proton");
      Assert.equal(
        Services.prefs.getBoolPref(NOVA_PREF),
        false,
        "Proton keeps Nova off"
      );
      Assert.equal(
        Services.prefs.getStringPref(BROWSER_STYLE_PREF),
        "proton",
        "Proton records the browser style"
      );
      Assert.equal(
        Services.prefs.getBoolPref("userChrome.tab.lepton_like_padding"),
        false,
        "Proton restores the stock tab style defaults"
      );
      Assert.ok(
        !Services.prefs.prefHasUserValue("userChrome.tab.lepton_like_padding"),
        "Proton does not write customization values"
      );

      await runFlashAction("theme-mode", "dark");
      Assert.equal(
        Services.prefs.getStringPref(FLASH_THEME_MODE_PREF),
        "dark",
        "Theme mode writes the Flash mode pref"
      );
      Assert.equal(
        LightweightThemeManager.themeData.theme.id,
        FLASH_THEME_ID,
        "Theme mode applies Flash dynamic theme data"
      );
      Assert.equal(
        LightweightThemeManager.themeData.theme.color_scheme,
        "dark",
        "Dark mode applies dark theme data"
      );
      Assert.ok(
        !LightweightThemeManager.themeData.darkTheme,
        "Forced dark mode does not wait for the system variant"
      );

      await runFlashAction("theme-color", "pine");
      Assert.equal(
        Services.prefs.getStringPref(FLASH_THEME_COLOR_PREF),
        "pine",
        "Theme color writes the Flash color pref"
      );
      Assert.equal(
        LightweightThemeManager.themeData.theme.toolbarColor,
        "#0a2015",
        "Color choice combines with the current dark mode"
      );

      await runFlashAction("theme-color", "default");
      Assert.ok(
        !Services.prefs.prefHasUserValue(FLASH_THEME_COLOR_PREF),
        "Default theme color clears the Flash color pref"
      );
      Assert.equal(
        LightweightThemeManager.themeData.theme.toolbarColor,
        "#081a2d",
        "Default color keeps the current dark mode with default colors"
      );

      await runFlashAction("theme-mode", "system");
      Assert.equal(
        Services.prefs.getStringPref(FLASH_THEME_MODE_PREF),
        "system",
        "System mode writes the Flash mode pref"
      );
      Assert.ok(
        LightweightThemeManager.themeData.darkTheme,
        "System mode keeps light and dark variants available"
      );
      Assert.notEqual(
        LightweightThemeManager.themeData.theme.toolbarColor,
        LightweightThemeManager.themeData.darkTheme.toolbarColor,
        "Light and dark variants visibly differ"
      );

      await runFlashAction("density", "touch");
      Assert.equal(
        Services.prefs.getIntPref(UIDENSITY_PREF),
        2,
        "Density action writes the UI density pref"
      );

      await runFlashAction("layout", "tree");
      Assert.equal(
        Services.prefs.getBoolPref(VERTICAL_TABS_PREF),
        true,
        "Tree layout enables vertical tabs"
      );
      Assert.equal(
        Services.prefs.getBoolPref(TREE_TABS_PREF),
        true,
        "Tree layout enables the tree"
      );

      await runFlashAction("layout", "vertical");
      Assert.equal(
        Services.prefs.getBoolPref(VERTICAL_TABS_PREF),
        true,
        "Vertical layout keeps vertical tabs on"
      );
      Assert.equal(
        Services.prefs.getBoolPref(TREE_TABS_PREF),
        false,
        "Vertical layout turns the tree off"
      );

      await runFlashAction("layout", "horizontal");
      Assert.equal(
        Services.prefs.getBoolPref(TREE_TABS_PREF),
        false,
        "Horizontal layout keeps the tree off"
      );
      Assert.equal(
        Services.prefs.getBoolPref(VERTICAL_TABS_PREF),
        false,
        "Horizontal layout disables vertical tabs"
      );

      await runFlashAction("tab-location", "bottomabove");
      Assert.equal(
        Services.prefs.getStringPref(TABBAR_POSITION_PREF),
        "bottomabove",
        "Tab location action writes the tab strip position"
      );

      Services.prefs.setBoolPref(PRIVACY_PREF, false);
      await runFlashAction("privacy-defaults", true);
      Assert.equal(
        Services.prefs.getBoolPref(PRIVACY_PREF),
        true,
        "Privacy action keeps the blocker enabled"
      );
    } finally {
      clearUserPrefs(ACTION_PREFS);
      FlashBrowserStyle.applyStockStyle();
      FlashThemeColors.clear();
    }
  }
);
