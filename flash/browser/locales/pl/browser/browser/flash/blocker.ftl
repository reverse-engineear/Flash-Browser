# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.

flash-blocker-header = Blokowanie reklam
flash-blocker-intro-description = Blokuje reklamy, skrypty śledzące i inne niechciane żądania, aby strony wczytywały się szybciej i mniej rozpraszały.
flash-blocker-setting-on =
    .label = Włączone
flash-blocker-setting-on-summary = Blokuje reklamy i elementy śledzące przy minimalnym wpływie na wczytywanie stron.
flash-blocker-setting-on-description = Flash blokuje:
flash-blocker-blocks-ads = Reklamy i żądania sieci reklamowych
flash-blocker-blocks-tracking = Skrypty i piksele śledzące
flash-blocker-blocks-annoyances = Uciążliwe wyskakujące okna i nakładki (przy włączonych listach elementów uciążliwych)
flash-blocker-partner-funding-title = Wesprzyj rozwój Waterfoksa
flash-blocker-partner-funding-description = Flash jest darmowy, otwartoźródłowy i niezależny. Zezwolenie na reklamy na stronach partnerów wyszukiwania to sposób, w jaki Flash finansuje swój rozwój i infrastrukturę. Możesz to wyłączyć w dowolnym momencie, ale pozostawienie tej opcji włączonej to najprostszy sposób na wsparcie projektu.
flash-blocker-setting-off =
    .label = Wyłączone
flash-blocker-setting-off-description = Flash nie blokuje żadnych reklam ani elementów śledzących. Rozszerzenia zewnętrzne nadal mogą niezależnie blokować treści.
flash-blocker-dropdown-label =
    .value = Reklamy partnerów wyszukiwania:
flash-blocker-dropdown-option-partner-exception =
    .label = Zezwalaj u partnerów wyszukiwania Waterfoksa
flash-blocker-dropdown-option-block-everything =
    .label = Blokuj u partnerów wyszukiwania Waterfoksa
flash-blocker-manage-filter-lists =
    .label = Zarządzaj listami filtrów…
flash-blocker-custom-filter-lists =
    .label = Własne listy filtrów…
flash-blocker-filter-lists-window =
    .title = Listy filtrów blokowania reklam
flash-blocker-filter-lists-dialog =
    .buttonlabelaccept = Zapisz zmiany
    .buttonaccesskeyaccept = Z
flash-blocker-filter-lists-description =
    .value = Wybierz aktywne listy filtrów.
flash-blocker-filter-lists-active-count =
    .value = Aktywne: { $activeCount } z { $totalCount }
flash-blocker-filter-lists-column-enabled =
    .label = Włączona
flash-blocker-filter-lists-column-name =
    .label = Lista filtrów
flash-blocker-filter-lists-column-category =
    .label = Kategoria
flash-blocker-filter-lists-enable =
    .label = Włącz
flash-blocker-filter-lists-disable =
    .label = Wyłącz
flash-blocker-extension-detected = Flash ma teraz wbudowane blokowanie reklam. Możesz sprawdzić swoje ustawienia.
flash-blocker-extension-detected-learn-more =
    .label = Dowiedz się więcej
flash-blocker-extension-detected-dismiss =
    .label = Nie pokazuj ponownie
flash-blocker-extension-install-warning = Flash ma już wbudowaną blokadę reklam. Korzystanie z dwóch blokad naraz może powodować nieprawidłowe działanie lub wolne wczytywanie stron.
flash-blocker-extension-install-got-it =
    .label = Rozumiem
flash-blocker-extension-install-learn-more =
    .label = Dowiedz się więcej
flash-blocker-third-party-notice-description = Rozszerzenie { $extensionName } również blokuje reklamy. Korzystanie z dwóch blokad reklam naraz może powodować problemy.
permissions-exceptions-flash-blocker-window2 =
    .title = Wyjątki dla blokowania reklam
    .style = { permissions-window2.style }
permissions-exceptions-manage-flash-blocker-desc = Możesz określić, na których witrynach blokowanie reklam ma być wyłączone. Wpisz dokładny adres witryny, a następnie kliknij „Dodaj wyjątek”.
flash-blocker-toolbar-button =
    .label = Blokowanie reklam
    .tooltiptext = Blokowanie reklam
flash-blocker-panel-not-available = Niedostępne na tej stronie
flash-blocker-panel-disabled = Blokowanie reklam jest wyłączone
flash-blocker-panel-partner-allowed = Reklamy dozwolone dla partnerów wyszukiwania
flash-blocker-panel-hero-count = Zablokowano: { $count }
flash-blocker-panel-hero-paused = Wstrzymano
flash-blocker-panel-hero-subtitle = na { $host }
flash-blocker-panel-category-ads = Reklamy
flash-blocker-panel-category-trackers = Elementy śledzące
flash-blocker-panel-category-popups = Wyskakujące okna
flash-blocker-panel-see-all = Zobacz wszystko, co zablokowano
flash-blocker-panel-toggle2 =
    .label = Blokuj reklamy na tej stronie
flash-blocker-panel-paused-card = Ta witryna znajduje się na liście dozwolonych. Reklamy, wyskakujące okna i elementy śledzące mogą się wczytywać, dopóki ponownie nie włączysz blokowania.
flash-blocker-panel-allowlist = Zarządzaj listą dozwolonych
flash-blocker-panel-allowlist-count =
    { $count ->
        [one] { $count } witryna
        [few] { $count } witryny
        [many] { $count } witryn
       *[other] { $count } witryny
    }
flash-blocker-panel-footer-stats = Zablokowano łącznie <b data-l10n-name="total">{ $count }</b> · zaoszczędzono { $size }
flash-blocker-panel-footer-settings = Ustawienia
flash-blocker-panel-back =
    .aria-label = Wstecz
flash-blocker-panel-detail-title = Zablokowano na tej stronie
flash-blocker-panel-detail-section-ads = Reklamy
flash-blocker-panel-detail-section-trackers = Elementy śledzące
flash-blocker-panel-detail-section-popups = Wyskakujące okna
flash-blocker-panel-detail-popup-note =
    { $count ->
        [one] { $count } wyskakujące okno zostało zablokowane automatycznie.
        [few] { $count } wyskakujące okna zostały zablokowane automatycznie.
        [many] { $count } wyskakujących okien zostało zablokowanych automatycznie.
       *[other] { $count } wyskakującego okna zostało zablokowane automatycznie.
    }
flash-blocker-panel-allow-domain = Zezwól
    .aria-label = Zezwól na { $domain }
flash-blocker-panel-domain-count = { $count }×
flash-blocker-show-badge-pref =
    .label = Pokazuj liczbę zablokowanych na przycisku paska narzędzi
flash-blocker-filter-lists-category-core = Domyślne
flash-blocker-filter-lists-category-privacy = Prywatność
flash-blocker-filter-lists-category-annoyances = Elementy uciążliwe
flash-blocker-filter-lists-category-optional = Opcjonalne
flash-blocker-filter-lists-category-regional = Regionalne
flash-blocker-filter-lists-search =
    .placeholder = Szukaj list filtrów…
flash-blocker-filter-lists-empty-state = Brak dostępnych list filtrów.
flash-blocker-filter-lists-refresh-now =
    .label = Odśwież teraz
flash-blocker-filter-lists-last-updated = Zaktualizowano { $date }
flash-blocker-filter-lists-never-updated =
    .value = Jeszcze nie aktualizowano
flash-blocker-filter-lists-next-refresh =
    .value = Następne odświeżenie: { $date }
flash-blocker-filter-lists-next-refresh-unknown =
    .value = Następne odświeżenie: nieznane
flash-blocker-custom-filter-lists-window =
    .title = Własne listy filtrów
flash-blocker-custom-filter-lists-dialog =
    .buttonlabelaccept = Zapisz zmiany
    .buttonaccesskeyaccept = Z
flash-blocker-custom-filter-lists-description = Dodaj adresy URL własnych list filtrów. Listy będą pobierane i stosowane razem z wbudowanymi filtrami.
flash-blocker-filter-lists-custom-heading =
    .value = Własne listy filtrów
flash-blocker-filter-lists-custom-input =
    .placeholder = Wpisz adres URL listy filtrów…
flash-blocker-filter-lists-custom-url-label =
    .value = Adres URL listy filtrów
flash-blocker-filter-lists-custom-col =
    .label = URL
flash-blocker-filter-lists-custom-add =
    .label = Dodaj
flash-blocker-filter-lists-custom-remove =
    .label = Usuń
flash-blocker-filter-lists-custom-remove-all =
    .label = Usuń wszystko
flash-blocker-filter-lists-custom-empty =
    .value = Nie dodano własnych list filtrów.
flash-blocker-custom-filters =
    .label = Moje filtry…
flash-blocker-custom-filters-window =
    .title = Moje filtry
flash-blocker-custom-filters-dialog =
    .buttonlabelaccept = Zapisz zmiany
    .buttonaccesskeyaccept = Z
flash-blocker-custom-filters-description = Dodaj własne reguły blokowania reklam. Wykorzystują one standardową składnię filtrów uBlock Origin i są stosowane razem z włączonymi listami filtrów.
flash-blocker-custom-filters-empty =
    .value = Brak własnych filtrów.
flash-blocker-custom-filters-status =
    { $count ->
        [0] Brak własnych filtrów.
        [one] { $count } własny filtr.
        [few] { $count } własne filtry.
        [many] { $count } własnych filtrów.
       *[other] { $count } własnego filtra.
    }
flash-blocker-custom-filters-status-unsaved = Niezapisane zmiany.
flash-blocker-custom-filters-import =
    .label = Importuj…
flash-blocker-custom-filters-export =
    .label = Eksportuj…
flash-blocker-custom-filters-load-error-title = Nie udało się wczytać
flash-blocker-custom-filters-load-error = Nie udało się wczytać własnych filtrów.
flash-blocker-custom-filters-save-error-title = Nie udało się zapisać
flash-blocker-custom-filters-save-error = Nie udało się zapisać własnych filtrów.
flash-blocker-custom-filters-import-error-title = Nie udało się zaimportować
flash-blocker-custom-filters-import-error = Nie udało się zaimportować wybranego pliku.
flash-blocker-custom-filters-export-error-title = Nie udało się wyeksportować
flash-blocker-custom-filters-export-error = Nie udało się wyeksportować własnych filtrów.
flash-blocker-custom-filters-import-picker-title = Importuj własne filtry
flash-blocker-custom-filters-export-picker-title = Eksportuj własne filtry
flash-blocker-custom-filters-import-replace-title = Zastąpić obecne filtry?
flash-blocker-custom-filters-import-replace-message = Importowanie zastąpi całą bieżącą zawartość edytora.
flash-blocker-extension-fallback-name-this = to rozszerzenie
flash-blocker-extension-fallback-name-your = Twoje rozszerzenie
flash-blocker-spotlight-title = Flash ma teraz wbudowane blokowanie reklam
flash-blocker-spotlight-subtitle = Zauważyliśmy, że masz zainstalowane rozszerzenie { $extensionName }. Flash ma teraz własną blokadę reklam. Korzystanie z niej pomaga wspierać Waterfoksa, ale wybór należy do Ciebie.
flash-blocker-spotlight-primary-button = Zachowaj obecną konfigurację
flash-blocker-spotlight-secondary-button = Sprawdź ustawienia
flash-blocker-prompt-title = Blokowanie reklam w Waterfoksie
flash-blocker-reenable-conflict-message = Jednoczesne korzystanie z blokowania reklam Waterfoksa i rozszerzenia „{ $extensionName }” może powodować nieprawidłowe działanie stron. Które rozwiązanie chcesz zachować?
flash-blocker-reenable-use-built-in = Użyj wbudowanej blokady
flash-blocker-reenable-keep-extension = Zachowaj blokadę z rozszerzenia
flash-blocker-extension-install-manage-settings = Blokowaniem reklam możesz zarządzać w menu Ustawienia > Prywatność i bezpieczeństwo.
flash-blocker-extension-install-anyway = Zainstaluj mimo to
flash-blocker-extension-install-keep-built-in = Nadal używaj wbudowanej blokady
pane-flash-blocker-title = Blokowanie reklam
    .title = { pane-flash-blocker-title }
flash-blocker-pane-header =
    .heading = Blokowanie reklam
flash-blocker-group =
    .label = Blokowanie reklam
    .description = Blokuje reklamy, skrypty śledzące i inne niechciane żądania, aby strony wczytywały się szybciej i mniej rozpraszały.
flash-blocker-enabled-toggle =
    .label = Blokuj reklamy i elementy śledzące
    .description = Blokuje reklamy i elementy śledzące przy minimalnym wpływie na wczytywanie stron.
flash-blocker-extension-notice =
    .message = Rozszerzenie { $extensionName } również blokuje reklamy. Korzystanie z dwóch blokad reklam naraz może powodować problemy.
flash-blocker-partner-select =
    .label = Reklamy partnerów wyszukiwania
    .description = Flash jest darmowy, otwartoźródłowy i niezależny. Zezwolenie na reklamy na stronach partnerów wyszukiwania to sposób, w jaki Flash finansuje swój rozwój i infrastrukturę. Możesz to wyłączyć w dowolnym momencie, ale pozostawienie tej opcji włączonej to najprostszy sposób na wsparcie projektu.
flash-blocker-lists-group =
    .label = Listy filtrów
flash-blocker-manage-lists-button =
    .label = Zarządzaj listami filtrów
flash-blocker-custom-lists-button =
    .label = Własne listy filtrów
flash-blocker-my-filters-button =
    .label = Moje filtry
flash-blocker-exceptions-group =
    .label = Wyjątki
flash-blocker-exceptions-button =
    .label = Zarządzaj wyjątkami
flash-blocked-page-title = Flash zablokował tę stronę
flash-blocked-page-heading = Flash zablokował tę stronę
flash-blocked-page-description = Ta strona została zablokowana przez regułę filtra blokowania reklam.
flash-blocked-page-details =
    .aria-label = Szczegóły zablokowanej strony
flash-blocked-page-blocked-url-label = Zablokowany adres URL
flash-blocked-page-matched-rule-label = Dopasowana reguła
flash-blocked-page-unavailable = Niedostępne
flash-blocked-page-hint = Kliknięcie „Wczytaj mimo to” tymczasowo zezwoli na otwarcie tej witryny do końca sesji.
flash-blocked-page-go-back = Wróć
flash-blocked-page-load-anyway = Wczytaj mimo to
