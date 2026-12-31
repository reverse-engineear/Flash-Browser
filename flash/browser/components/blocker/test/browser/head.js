/* Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/publicdomain/zero/1.0/ */

const { FlashBlockerService: blocker } = ChromeUtils.importESModule(
  "resource:///modules/FlashBlockerService.sys.mjs"
);
const FIXTURE_DIRECTORY =
  "/browser/flash/browser/components/blocker/test/browser/";

function publishNativeRules(
  rules = ["||unrelated.example^"],
  resources = "[]",
  permissionMask = 0
) {
  const engine = Cc["@flash.com/flash-blocker-engine;1"].createInstance(
    Ci.nsIFlashBlockerEngine
  );
  engine.initFromListsWithPermissions([rules.join("\n")], [permissionMask]);
  engine.useResources(resources);
  blocker._publishEngine(engine, resources);
  return engine;
}

async function setupBlocker(extraPrefs = []) {
  const initialize = blocker._initializeEngineWithRetry;
  const original = blocker._engine?.serialize();
  const resources = blocker._resourcePayload;
  blocker._initializeEngineWithRetry = async () => {};
  registerCleanupFunction(async () => {
    try {
      await SpecialPowers.popPrefEnv();
      blocker._clearTopLevelNavigationState();
      blocker._clearEngine();
      if (original) {
        const engine = Cc[
          "@flash.com/flash-blocker-engine;1"
        ].createInstance(Ci.nsIFlashBlockerEngine);
        engine.initFromCache(original);
        engine.useResources(resources);
        blocker._publishEngine(engine, resources);
      }
    } finally {
      blocker._initializeEngineWithRetry = initialize;
    }
  });
  await SpecialPowers.pushPrefEnv({
    set: [
      ["flash.blocker.enabled", true],
      ["flash.blocker.allowSearchPartnerAds", false],
      ["flash.blocker.domainExceptions", "{}"],
      ...extraPrefs,
    ],
  });
  await blocker.init();
  return publishNativeRules();
}

async function contentFetch(browser, url) {
  return SpecialPowers.spawn(browser, [url], async target => {
    try {
      const response = await content.fetch(target);
      return { success: response.ok, text: await response.text() };
    } catch (error) {
      return { success: false, name: error.name };
    }
  });
}

async function serverHits(url) {
  const query = new URL(url);
  query.searchParams.set("case", "hits");
  return (await fetch(query.href)).json();
}
