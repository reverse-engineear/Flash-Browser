/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { Preferences } from "chrome://global/content/preferences/Preferences.mjs";
import { SettingGroupManager } from "chrome://browser/content/preferences/config/SettingGroupManager.mjs";

const PRIVACY_POLICY_URL = "https://www.flash.com/docs/policies/privacy/";

Preferences.addSetting({ id: "flash-data-collection" });
Preferences.addSetting({ id: "flash-data-collection-notice" });

SettingGroupManager.registerGroups({
  flashDataCollection: {
    items: [
      {
        id: "flash-data-collection",
        l10nId: "flash-data-collection-group",
        control: "moz-fieldset",
        iconSrc: "chrome://global/skin/icons/trending.svg",
        controlAttrs: {
          headinglevel: 2,
          badge: "flash-exclusive",
          "data-l10n-attrs": "searchkeywords",
        },
        items: [
          {
            id: "flash-data-collection-notice",
            control: "a",
            l10nId: "flash-data-collection-link",
            slot: "support-link",
            controlAttrs: {
              id: "flashDataCollectionPrivacyNotice",
              href: PRIVACY_POLICY_URL,
              target: "_blank",
            },
          },
        ],
      },
    ],
  },
});
