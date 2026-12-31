# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

## Ad blocking

flash-blocker-header = Ad Blocking

flash-blocker-intro-description = Blocks ads, tracking scripts, and other unwanted requests for faster page loads and fewer distractions.

flash-blocker-setting-on =
    .label = On

flash-blocker-setting-on-summary = Blocks ads and trackers with minimal impact on page loading.

flash-blocker-setting-on-description = Flash blocks the following:

flash-blocker-blocks-ads = Ads and ad network requests

flash-blocker-blocks-tracking = Tracking scripts and pixels

flash-blocker-blocks-annoyances = Nuisance popups and overlays (with annoyance lists enabled)

flash-blocker-partner-funding-title = Support Flash’s development

flash-blocker-partner-funding-description = Flash is free, open source, and independent. Allowing ads on search partner pages is how Flash funds development and infrastructure. You can turn this off at any time, but keeping it on is the easiest way to support the project.

flash-blocker-setting-off =
    .label = Off

flash-blocker-setting-off-description = No ads or trackers are blocked by Flash. Third-party extensions can still block content independently.

flash-blocker-dropdown-label =
    .value = Search partner ads:

flash-blocker-dropdown-option-partner-exception =
    .label = Allow on Flash search partners

flash-blocker-dropdown-option-block-everything =
    .label = Disallow on Flash search partners

flash-blocker-manage-filter-lists =
    .label = Manage Filter Lists…

flash-blocker-custom-filter-lists =
    .label = Custom Filter Lists…

flash-blocker-filter-lists-window =
    .title = Ad blocking filter lists

flash-blocker-filter-lists-dialog =
    .buttonlabelaccept = Save Changes
    .buttonaccesskeyaccept = S

flash-blocker-filter-lists-description =
    .value = Choose which filter lists are active.

# Variables:
#   $activeCount (Number) - Number of enabled filter lists.
#   $totalCount (Number) - Total number of available filter lists.
flash-blocker-filter-lists-active-count =
    .value = { $activeCount } active of { $totalCount }

flash-blocker-filter-lists-column-enabled =
    .label = Enabled

flash-blocker-filter-lists-column-name =
    .label = Filter List

flash-blocker-filter-lists-column-category =
    .label = Category

flash-blocker-filter-lists-enable =
    .label = Enable

flash-blocker-filter-lists-disable =
    .label = Disable

flash-blocker-extension-detected = Flash now has built-in ad blocking. You can review your setup in settings.

flash-blocker-extension-detected-learn-more =
    .label = Learn more

flash-blocker-extension-detected-dismiss =
    .label = Don’t show again

flash-blocker-extension-install-warning = Flash already has a built-in ad blocker. Running two ad blockers can cause pages to break or load slowly.

flash-blocker-extension-install-got-it =
    .label = Got it

flash-blocker-extension-install-learn-more =
    .label = Learn more

# Variables:
#   $extensionName (String) - Name of the third-party extension controlling ad blocking.
flash-blocker-third-party-notice-description = { $extensionName } is also blocking ads. Running two ad blockers can cause issues.

permissions-exceptions-flash-blocker-window2 =
    .title = Exceptions for Ad Blocking
    .style = { permissions-window2.style }

permissions-exceptions-manage-flash-blocker-desc = You can specify which websites have ad blocking turned off. Type the exact address of the site you want to manage and then click Add Exception.

flash-blocker-toolbar-button =
    .label = Ad blocking
    .tooltiptext = Ad blocking

flash-blocker-panel-not-available = Not available on this page

flash-blocker-panel-disabled = Ad blocking is off

flash-blocker-panel-partner-allowed = Ads allowed for search partners

# Variables:
#   $count (Number) - Number of requests blocked on this page.
flash-blocker-panel-hero-count = { $count } blocked

flash-blocker-panel-hero-paused = Paused

# Variables:
#   $host (String) - Host of the current page.
flash-blocker-panel-hero-subtitle = on { $host }

flash-blocker-panel-category-ads = Ads

flash-blocker-panel-category-trackers = Trackers

flash-blocker-panel-category-popups = Pop-ups

flash-blocker-panel-see-all = See everything blocked

flash-blocker-panel-toggle2 =
    .label = Block ads on this site

flash-blocker-panel-paused-card = This site is on your allowlist. Ads, pop-ups, and trackers can load until you turn blocking back on.

flash-blocker-panel-allowlist = Manage allowlist

# Variables:
#   $count (Number) - Number of sites on the allowlist.
flash-blocker-panel-allowlist-count =
    { $count ->
        [one] { $count } site
       *[other] { $count } sites
    }

# Variables:
#   $count (Number) - Number of requests blocked since installation.
#   $size (String) - Localized estimate of data saved, e.g. "41 MB".
flash-blocker-panel-footer-stats = <b data-l10n-name="total">{ $count }</b> blocked all time · { $size } saved

flash-blocker-panel-footer-settings = Settings

flash-blocker-panel-back =
    .aria-label = Back

flash-blocker-panel-detail-title = Blocked on this page

flash-blocker-panel-detail-section-ads = Advertising

flash-blocker-panel-detail-section-trackers = Trackers

flash-blocker-panel-detail-section-popups = Pop-ups

# Variables:
#   $count (Number) - Number of blocked pop-up windows.
flash-blocker-panel-detail-popup-note =
    { $count ->
        [one] { $count } pop-up window was blocked automatically.
       *[other] { $count } pop-up windows were blocked automatically.
    }

# Variables:
#   $domain (String) - Domain the user can allow on the current site.
flash-blocker-panel-allow-domain = Allow
    .aria-label = Allow { $domain }

# Variables:
#   $count (Number) - Number of times requests to the domain were blocked.
flash-blocker-panel-domain-count = ×{ $count }

flash-blocker-show-badge-pref =
    .label = Show blocked count on toolbar button

flash-blocker-filter-lists-category-core = Default

flash-blocker-filter-lists-category-privacy = Privacy

flash-blocker-filter-lists-category-annoyances = Annoyances

flash-blocker-filter-lists-category-optional = Optional

flash-blocker-filter-lists-category-regional = Regional

flash-blocker-filter-lists-search =
    .placeholder = Search filter lists…

flash-blocker-filter-lists-empty-state = No filter lists available.

flash-blocker-filter-lists-refresh-now =
    .label = Refresh Now

# Variables:
#   $date (String) - Human-readable date/time of the last successful list update.
flash-blocker-filter-lists-last-updated = Updated { $date }

flash-blocker-filter-lists-never-updated =
    .value = Not yet updated

# Variables:
#   $date (String) - Human-readable date/time of the next scheduled list update.
flash-blocker-filter-lists-next-refresh =
    .value = Next refresh: { $date }

flash-blocker-filter-lists-next-refresh-unknown =
    .value = Next refresh: unknown

flash-blocker-custom-filter-lists-window =
    .title = Custom Filter Lists

flash-blocker-custom-filter-lists-dialog =
    .buttonlabelaccept = Save Changes
    .buttonaccesskeyaccept = S

flash-blocker-custom-filter-lists-description = Add URLs of custom filter lists. Lists will be fetched and applied alongside built-in filters.

flash-blocker-filter-lists-custom-heading =
    .value = Custom Filter Lists

flash-blocker-filter-lists-custom-input =
    .placeholder = Enter filter list URL…

flash-blocker-filter-lists-custom-url-label =
    .value = Filter list URL

flash-blocker-filter-lists-custom-col =
    .label = URL

flash-blocker-filter-lists-custom-add =
    .label = Add

flash-blocker-filter-lists-custom-remove =
    .label = Remove

flash-blocker-filter-lists-custom-remove-all =
    .label = Remove All

flash-blocker-filter-lists-custom-empty =
    .value = No custom filter lists added.

flash-blocker-custom-filters =
    .label = My Filters…

flash-blocker-custom-filters-window =
    .title = My Filters

flash-blocker-custom-filters-dialog =
    .buttonlabelaccept = Save Changes
    .buttonaccesskeyaccept = S

flash-blocker-custom-filters-description = Add your own ad blocking rules. These use standard uBlock Origin filter syntax and are applied alongside your enabled filter lists.

flash-blocker-custom-filters-empty =
    .value = No custom filters.

# Variables:
#   $count (Number) - Number of custom filters currently configured.
flash-blocker-custom-filters-status =
    { $count ->
        [0] No custom filters.
        [one] 1 custom filter.
       *[other] { $count } custom filters.
    }

flash-blocker-custom-filters-status-unsaved = Unsaved changes.

flash-blocker-custom-filters-import =
    .label = Import…

flash-blocker-custom-filters-export =
    .label = Export…

flash-blocker-custom-filters-load-error-title = Load failed

flash-blocker-custom-filters-load-error = Custom filters could not be loaded.

flash-blocker-custom-filters-save-error-title = Save failed

flash-blocker-custom-filters-save-error = Custom filters could not be saved.

flash-blocker-custom-filters-import-error-title = Import failed

flash-blocker-custom-filters-import-error = The selected file could not be imported.

flash-blocker-custom-filters-export-error-title = Export failed

flash-blocker-custom-filters-export-error = Custom filters could not be exported.

flash-blocker-custom-filters-import-picker-title = Import custom filters

flash-blocker-custom-filters-export-picker-title = Export custom filters

flash-blocker-custom-filters-import-replace-title = Replace current filters?

flash-blocker-custom-filters-import-replace-message = Importing will replace everything currently in the editor.

flash-blocker-extension-fallback-name-this = this extension

flash-blocker-extension-fallback-name-your = your extension

flash-blocker-spotlight-title = Flash now includes ad blocking

# Variables:
#   $extensionName (String) - Name of the user’s existing ad-blocking extension.
flash-blocker-spotlight-subtitle = We noticed you have { $extensionName } installed. Flash now has its own ad blocker. Using it helps support Flash, but it’s your call.

flash-blocker-spotlight-primary-button = Keep my current setup

flash-blocker-spotlight-secondary-button = Review settings

flash-blocker-prompt-title = Flash ad blocking

# Variables:
#   $extensionName (String) - Name of the extension that conflicts with built-in ad blocking.
flash-blocker-reenable-conflict-message = Running both Flash ad blocking and “{ $extensionName }” can cause pages to break. Which would you like to keep?

flash-blocker-reenable-use-built-in = Use built-in blocker

flash-blocker-reenable-keep-extension = Keep extension blocker

flash-blocker-extension-install-manage-settings = You can manage ad blocking in Settings > Privacy & Security.

flash-blocker-extension-install-anyway = Install anyway

flash-blocker-extension-install-keep-built-in = Keep using built-in blocker

pane-flash-blocker-title = Ad Blocking
    .title = { pane-flash-blocker-title }

flash-blocker-pane-header =
    .heading = Ad Blocking

flash-blocker-group =
    .label = Ad blocking
    .description = Blocks ads, tracking scripts, and other unwanted requests for faster page loads and fewer distractions.

flash-blocker-enabled-toggle =
    .label = Block ads and trackers
    .description = Blocks ads and trackers with minimal impact on page loading.

# Variables:
#   $extensionName (String) - Name of the third-party extension that also blocks ads.
flash-blocker-extension-notice =
    .message = { $extensionName } is also blocking ads. Running two ad blockers can cause issues.

flash-blocker-partner-select =
    .label = Search partner ads
    .description = Flash is free, open source, and independent. Allowing ads on search partner pages is how Flash funds development and infrastructure. You can turn this off at any time, but keeping it on is the easiest way to support the project.

flash-blocker-lists-group =
    .label = Filter lists

flash-blocker-manage-lists-button =
    .label = Manage filter lists

flash-blocker-custom-lists-button =
    .label = Custom filter lists

flash-blocker-my-filters-button =
    .label = My filters

flash-blocker-exceptions-group =
    .label = Exceptions

flash-blocker-exceptions-button =
    .label = Manage exceptions

flash-blocked-page-title = Flash blocked this page

flash-blocked-page-heading = Flash blocked this page

flash-blocked-page-description = This page was blocked by an ad blocking filter rule.

flash-blocked-page-details =
    .aria-label = Blocked page details

flash-blocked-page-blocked-url-label = Blocked URL

flash-blocked-page-matched-rule-label = Matched rule

flash-blocked-page-unavailable = Unavailable

flash-blocked-page-hint = “Load anyway” will temporarily allow this site for the rest of your session.

flash-blocked-page-go-back = Go back

flash-blocked-page-load-anyway = Load anyway
