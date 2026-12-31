/* Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

async function forEachFlashStyle(task) {
  const { FlashBrowserStyle } = ChromeUtils.importESModule(
    "resource:///modules/FlashBrowserStyle.sys.mjs"
  );
  for (const [style, prefs] of Object.entries(FlashBrowserStyle.PRESETS)) {
    await SpecialPowers.pushPrefEnv({
      set: [
        ["browser.theme.flash.chromeSheet", 0],
        ["browser.theme.flash.browserStyle", style],
        ["browser.nova.enabled", style == "nova"],
        ...Object.entries(prefs),
      ],
    });
    try {
      // pushPrefEnv resolves before the preset's -moz-pref media queries refresh.
      await new Promise(resolve =>
        window.requestAnimationFrame(() =>
          window.requestAnimationFrame(resolve)
        )
      );
      await task(style);
    } finally {
      await SpecialPowers.popPrefEnv();
    }
  }
}

async function readFlashStyleSheets(url, seen = new Set()) {
  if (seen.has(url)) {
    return "";
  }
  seen.add(url);
  const css = await (await fetch(url)).text();
  const sheets = [css];
  for (const match of css.matchAll(
    /@import\s+url\(\s*["']([^"']+)["']\s*\)\s*;/g
  )) {
    const importedURL = Services.io.newURI(
      match[1],
      null,
      Services.io.newURI(url)
    ).spec;
    sheets.push(await readFlashStyleSheets(importedURL, seen));
  }
  return sheets.join("\n");
}
