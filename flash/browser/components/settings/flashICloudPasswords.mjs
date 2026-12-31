/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { SettingGroupManager } from "chrome://browser/content/preferences/config/SettingGroupManager.mjs";
import { ICloudPasswordsUI } from "chrome://browser/content/flash/settings/ICloudPasswordsUI.mjs";
import { Preferences } from "chrome://global/content/preferences/Preferences.mjs";

window.MozXULElement.insertFTLIfNeeded("browser/flash/icloud-passwords.ftl");

const ui = new ICloudPasswordsUI(window, () => {
  Preferences.getSetting("flash-icloud-state")?.onChange();
});
const deps = ["flash-icloud-state"];

function getIdleTimeoutOption(seconds) {
  let unit = "seconds";
  let amount = seconds;
  if (seconds % 3600 === 0) {
    unit = "hours";
    amount = seconds / 3600;
  } else if (seconds % 60 === 0) {
    unit = "minutes";
    amount = seconds / 60;
  }
  return {
    value: seconds,
    l10nId: `flash-icloud-idle-${unit}`,
    l10nArgs: { [unit]: amount },
  };
}

Preferences.addSetting({ id: "flash-icloud-state" });
Preferences.addSetting({
  id: "flash-icloud-enabled",
  deps,
  get: () => ui.enabled,
  set: value => ui.run("enabled", !!value),
  disabled: () => !ui.canConfigure("enabled"),
  visible: () => ui.available,
});

for (const [settingName, get] of [
  ["destination", () => (ui.provider.saveByDefault ? "icloud" : "local")],
  ["otp", () => ui.provider.otpEnabled],
  ["idleTimeout", () => ui.idleTimeout],
]) {
  const setting = {
    id: `flash-icloud-${settingName}`,
    deps,
    get,
    set: value =>
      ui.setPreference(
        settingName,
        settingName === "destination" ? value === "icloud" : value
      ),
    disabled: () => !ui.canConfigure(settingName),
    visible: () => ui.available && ui.enabled,
  };
  if (settingName === "idleTimeout") {
    setting.getControlConfig = function getControlConfig(config) {
      const seconds = get();
      const values = [...new Set([60, 300, 900, 3600, seconds])].sort(
        (a, b) => a - b
      );
      return {
        ...config,
        options: values.map(getIdleTimeoutOption),
      };
    };
  }
  Preferences.addSetting(setting);
}

for (const action of ["unlock", "lock", "manager"]) {
  Preferences.addSetting({
    id: `flash-icloud-${action}`,
    deps,
    disabled: () => !ui.canRun(action),
    visible: () => {
      if (!ui.available || !ui.enabled) {
        return false;
      }
      if (action === "manager") {
        return true;
      }
      return action === "lock" ? ui.ready : !ui.ready;
    },
    onUserClick: () => ui.run(action),
  });
}

Preferences.addSetting({
  id: "flash-icloud-experimental",
  deps,
  visible: () => ui.available,
});
Preferences.addSetting({
  id: "flash-icloud-connection",
  deps,
  visible: () => ui.available && ui.enabled,
});
Preferences.addSetting({
  id: "flash-icloud-status",
  deps,
  getControlConfig: config => ({
    ...config,
    l10nId: `${ui.statusL10nId}-label`,
    controlAttrs: { role: "status", "aria-atomic": "true" },
  }),
});
Preferences.addSetting({
  id: "flash-icloud-error",
  deps,
  visible: () => ui.available && !!ui.errorL10nId,
  getControlConfig: config => ({
    ...config,
    l10nId: `${ui.errorL10nId || "flash-icloud-error-status"}-message`,
    controlAttrs: { type: "error", role: "alert", "aria-atomic": "true" },
  }),
});

SettingGroupManager.registerGroups({
  flashICloudPasswords: {
    l10nId: "flash-icloud-group",
    headingLevel: 2,
    subcategory: "icloud-passwords",
    controlAttrs: { badge: "flash-exclusive" },
    items: [
      {
        id: "flash-icloud-experimental",
        control: "moz-message-bar",
        l10nId: "flash-icloud-experimental",
        controlAttrs: { type: "warning", role: "note" },
      },
      {
        id: "flash-icloud-enabled",
        l10nId: "flash-icloud-enable-toggle",
        control: "moz-toggle",
        controlAttrs: { ".inputLayout": "inline-end" },
      },
      {
        id: "flash-icloud-connection",
        control: "moz-box-group",
        items: [
          {
            id: "flash-icloud-status",
            control: "moz-box-item",
            items: [
              {
                id: "flash-icloud-manager",
                l10nId: "flash-icloud-manager-button",
                control: "moz-button",
                slot: "actions",
              },
              {
                id: "flash-icloud-unlock",
                l10nId: "flash-icloud-unlock-button",
                control: "moz-button",
                slot: "actions",
              },
              {
                id: "flash-icloud-lock",
                l10nId: "flash-icloud-lock-button",
                control: "moz-button",
                slot: "actions",
              },
            ],
          },
        ],
      },
      { id: "flash-icloud-error", control: "moz-message-bar" },
      {
        id: "flash-icloud-idleTimeout",
        l10nId: "flash-icloud-idle-timeout",
        control: "moz-select",
        controlAttrs: { ".inputLayout": "inline-end" },
      },
      {
        id: "flash-icloud-destination",
        l10nId: "flash-icloud-destination",
        control: "moz-select",
        controlAttrs: { ".inputLayout": "inline-end" },
        options: [
          { value: "local", l10nId: "flash-icloud-destination-local" },
          { value: "icloud", l10nId: "flash-icloud-destination-icloud" },
        ],
      },
      {
        id: "flash-icloud-otp",
        l10nId: "flash-icloud-otp-toggle",
        control: "moz-toggle",
        controlAttrs: { ".inputLayout": "inline-end" },
      },
    ],
  },
});

ui.start();
