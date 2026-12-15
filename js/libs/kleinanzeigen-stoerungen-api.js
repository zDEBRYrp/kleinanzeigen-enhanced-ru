/**
 * Anbindung an kleinanzeigen-stoerungen.de (kuenftig bazaradar).
 *
 * ACHTUNG - Zwillingsdatei: Sie liegt gleichlautend unter src/js/ und
 * firefox/js/ und muss in beiden Fassungen gleich bleiben. Die
 * Firefox-Portierung ist sonst eigenstaendig; genau deshalb sind hier schon
 * einmal Aenderungen nur auf einer Seite angekommen.
 *
 * v3.0 (08/2026) - Die Seite ist inzwischen mehr als Kleinanzeigen. Bis dahin
 * konnte der Melde-Deeplink keine Plattform mitgeben und landete immer auf der
 * Startseite; jede automatisch erkannte Stoerung wurde dadurch zwangslaeufig
 * als Kleinanzeigen-Stoerung gezaehlt - auch die von Vinted, wo mehr Meldungen
 * herkommen als von Kleinanzeigen. Neu sind deshalb:
 *
 *   - `platform` im Deeplink, plus das direkte Ziel /<plattform>
 *   - `client` und `clientVersion` (Chrome oder Firefox, und welche Fassung),
 *     rein fuer die interne Auswertung
 *   - getStatus(): fragt, ob dort gerade schon eine Stoerung laeuft
 */

/**
 * Zeitgrenze für die Statusabfrage. Bewusst knapp: Der Hinweis kommt auch
 * ohne diese Angabe zustande, nur eben ohne die Zeile "Andere melden das
 * gerade auch".
 */
const STATUS_REQUEST_TIMEOUT_MS = 3000;

class KleinanzeigenStoerungsAPI {
    constructor() {
        this.baseUrl = 'https://kleinanzeigen-stoerungen.de'; //'http://localhost:3000';
        this.version = '3.0';

        /** Standard-Plattform der Seite; sie wohnt auf der Startseite. */
        this.defaultPlatform = 'kleinanzeigen';

        // Statusabfragen werden hier gehalten, damit nicht jeder Seitenaufruf
        // eine eigene Anfrage ausloest. Die Seite liefert ohnehin nur im
        // Minutentakt neue Werte.
        this._statusCache = null;

        // Vereinfachte Error-Konfiguration - 6 Hauptkategorien nur
        this.errorConfigs = {
            // App Probleme
            app_not_working: {
                category: 'APP',
                type: 'APP_ERROR',
                title: 'App funktioniert nicht',
                priority: 'high'
            },
            app_crash: {
                category: 'APP',
                type: 'APP_CRASH',
                title: 'App stürzt ab',
                priority: 'high'
            },
            app_slow: {
                category: 'APP',
                type: 'APP_SLOW',
                title: 'App ist langsam',
                priority: 'medium'
            },

            // Website Probleme
            website_not_working: {
                category: 'WEBSITE',
                type: 'SITE_ERROR',
                title: 'Website funktioniert nicht',
                priority: 'high'
            },
            service_unavailable: {
                category: 'WEBSITE',
                type: 'SERVICE_UNAVAILABLE',
                title: 'Service nicht verfügbar',
                priority: 'high'
            },
            timeout: {
                category: 'WEBSITE',
                type: 'TIMEOUT',
                title: 'Verbindungs-Timeout',
                priority: 'high'
            },
            page_not_loading: {
                category: 'WEBSITE',
                type: 'PAGE_LOAD_ERROR',
                title: 'Seite lädt nicht',
                priority: 'medium'
            },
            messages_not_loading: {
                category: 'WEBSITE',
                type: 'MESSAGES_ERROR',
                title: 'Nachrichten laden nicht',
                priority: 'medium'
            },
            search_not_working: {
                category: 'WEBSITE',
                type: 'SEARCH_ERROR',
                title: 'Suche funktioniert nicht',
                priority: 'medium'
            },
            upload_failed: {
                category: 'WEBSITE',
                type: 'UPLOAD_ERROR',
                title: 'Upload fehlgeschlagen',
                priority: 'medium'
            },

            // Login Probleme
            login_failed: {
                category: 'LOGIN',
                type: 'LOGIN_ERROR',
                title: 'Login funktioniert nicht',
                priority: 'high'
            },
            account_blocked: {
                category: 'LOGIN',
                type: 'ACCOUNT_SUSPENDED',
                title: 'Konto gesperrt',
                priority: 'high'
            },
            password_reset_failed: {
                category: 'LOGIN',
                type: 'PASSWORD_RESET_ERROR',
                title: 'Passwort zurücksetzen geht nicht',
                priority: 'medium'
            },
            sms_verification_failed: {
                category: 'LOGIN',
                type: 'SMS_ERROR',
                title: 'SMS-Verifizierung klappt nicht',
                priority: 'medium'
            },
            browser_blocked: {
                category: 'LOGIN',
                type: 'BROWSER_BLOCKED',
                title: 'Du wurdest gesperrt',
                priority: 'high'
            },

            // IP Gesperrt
            ip_blocked: {
                category: 'IP_BLOCKED',
                type: 'IP_BLOCKED',
                title: 'IP Gesperrt',
                priority: 'high'
            },
            access_denied: {
                category: 'IP_BLOCKED',
                type: 'ACCESS_DENIED',
                title: 'Zugriff verweigert',
                priority: 'high'
            },

            // Betrug / Betrogen
            fraud_detected: {
                category: 'FRAUD',
                type: 'FRAUD_DETECTED',
                title: 'Betrug erkannt',
                priority: 'high'
            },
            fake_ad: {
                category: 'FRAUD',
                type: 'FAKE_AD',
                title: 'Fake-Anzeige entdeckt',
                priority: 'high'
            },
            payment_fraud: {
                category: 'FRAUD',
                type: 'PAYMENT_FRAUD',
                title: 'Zahlungsbetrug',
                priority: 'high'
            },
            account_takeover: {
                category: 'FRAUD',
                type: 'ACCOUNT_TAKEOVER',
                title: 'Account wurde übernommen',
                priority: 'high'
            },

            // Sonstiges
            other_problem: {
                category: 'OTHER',
                type: 'OTHER_ERROR',
                title: 'Sonstiges Problem',
                priority: 'medium'
            },
            email_not_working: {
                category: 'OTHER',
                type: 'EMAIL_ERROR',
                title: 'E-Mail-Benachrichtigungen kommen nicht',
                priority: 'low'
            },
            rating_not_working: {
                category: 'OTHER',
                type: 'RATING_ERROR',
                title: 'Bewertungssystem funktioniert nicht',
                priority: 'low'
            }
        };

        // HTTP Status Code Mapping - angepasst an neue Kategorien
        this.httpStatusMapping = {
            // IP-Probleme
            403: 'ip_blocked',
            429: 'ip_blocked',

            // Website-Probleme
            503: 'service_unavailable',
            504: 'timeout',
            500: 'page_not_loading',
            502: 'page_not_loading',
            404: 'page_not_loading',

            // Login-Probleme (bei Auth-Endpunkten)
            401: 'login_failed',
            423: 'account_blocked'
        };
    }

    /**
     * Hauptmethode: Störungsmeldung generieren und öffnen
     * @param {string|number} errorKey - Error-Key oder HTTP-Status
     * @param {Object} options - Zusätzliche Optionen
     */
    reportError(errorKey, options = {}) {
        const url = this.buildReportUrl(errorKey, options);

        // URL öffnen. `noopener`: Die geöffnete Seite soll keine Rückreferenz
        // auf den Marktplatz-Tab bekommen.
        if (typeof window !== 'undefined') {
            window.open(url, '_blank', 'noopener');
        }

        // Analytics (falls vorhanden)
        this.trackReport(errorKey, options);

        return url;
    }

    /**
     * Adresse der Plattformseite - ohne Melde-Deeplink.
     *
     * Ziel für den Fall, dass dort ohnehin schon eine Störung läuft: Dann ist
     * die Frage des Nutzers "liegt es an mir?" und nicht "wie melde ich das?".
     * Die Kampagnen-Parameter bleiben auf der Seite erhalten (siehe
     * useAutoReport dort), damit sich diese Besuche von anderen unterscheiden
     * lassen - sonst wäre der Kanal in der Auswertung unsichtbar.
     */
    buildPlatformUrl(platformId) {
        const params = new URLSearchParams({
            utm_source: 'extension',
            utm_medium: 'outage-hint',
            utm_campaign: platformId || this.defaultPlatform,
        });

        const client = this.getClient();
        if (client) params.set('utm_content', client);

        return `${this.baseUrl}${this.getPlatformPath(platformId)}?${params.toString()}`;
    }

    /**
     * Plattformseite öffnen und den Weg festhalten.
     *
     * Bewusst ein eigenes Ereignis und nicht `outageReported_*`: Wer nachsieht,
     * was los ist, tut etwas anderes als wer meldet. Beides in einen Topf zu
     * werfen würde genau die Frage verdecken, wegen der die Unterscheidung
     * eingebaut wurde.
     */
    openPlatformPage(platformId, status = null) {
        const url = this.buildPlatformUrl(platformId);

        if (typeof window !== 'undefined') {
            window.open(url, '_blank', 'noopener');
        }

        if (typeof analytics === 'function') {
            analytics(`outageStatusOpened_${platformId}`, `error:${this.statusKey(status)}`);
        }

        return url;
    }

    /**
     * Lage als kurze Kennung fürs Tracking.
     *
     * `unbekannt` heisst: Der Abruf der Störungsseite ist fehlgeschlagen. Das
     * von `normal` zu trennen ist wichtig - sonst sieht ein ausgefallener
     * Endpunkt in der Auswertung aus wie eine ruhige Lage.
     */
    statusKey(status) {
        if (status === null || status === undefined) return 'unbekannt';
        return status.status || 'unbekannt';
    }

    /**
     * Welcher Browser meldet hier?
     *
     * Die Meldung selbst wird spaeter von der Website abgeschickt - dort ist
     * nur noch der Browser zu sehen, nicht welche Erweiterung sie angestossen
     * hat. Ohne diese Angabe waere 'extension' eine Sammelkategorie, in der
     * sich Chrome-Erweiterung und Firefox-Add-on nicht trennen lassen.
     */
    getClient() {
        // Der Erweiterungs-Ursprung ist eindeutig: moz-extension: gibt es nur
        // in Firefox, chrome-extension: im Rest.
        const url = this.getRuntime()?.getURL?.('') || '';
        if (url.startsWith('moz-extension:')) return 'firefox';
        if (url.startsWith('chrome-extension:')) return 'chrome';
        return null;
    }

    /** Fassung der Erweiterung, fuer die interne Auswertung. */
    getClientVersion() {
        return this.getRuntime()?.getManifest?.()?.version || null;
    }

    /**
     * Die Laufzeit-Schnittstelle der Erweiterung.
     *
     * Diese Datei liegt gleichlautend in der Chrome- und der Firefox-Fassung.
     * Firefox kennt `chrome.runtime` zwar auch, fuehrt aber `browser` als
     * eigentliche Schnittstelle - und in der Firefox-Portierung laeuft ohnehin
     * das browser-polyfill. Beides zu pruefen kostet nichts und erspart es,
     * die Datei zweimal zu pflegen.
     */
    getRuntime() {
        if (typeof browser !== 'undefined' && browser?.runtime) return browser.runtime;
        if (typeof chrome !== 'undefined' && chrome?.runtime) return chrome.runtime;
        return null;
    }

    /**
     * Adresse der Plattformseite: Die Standard-Plattform wohnt auf der
     * Startseite, alle anderen unter ihrer Kennung. Direkt dorthin zu
     * verlinken spart die Weiterleitung - `platform` faehrt trotzdem mit,
     * damit die Seite die Zuordnung nicht aus dem Pfad raten muss.
     */
    getPlatformPath(platformId) {
        return !platformId || platformId === this.defaultPlatform ? '/' : `/${platformId}`;
    }

    /**
     * Aktuelle Lage bei kleinanzeigen-stoerungen.de.
     *
     * Wozu: Ein Hinweis waehrend einer laufenden Stoerung ist etwas anderes
     * als einer im Normalzustand. Laeuft dort schon etwas, kann der Hinweis
     * das sagen ("23 Meldungen in der letzten Stunde") - das ist das staerkste
     * Argument, selbst zu melden, und zugleich die Antwort auf die Frage, die
     * der Nutzer gerade hat.
     *
     * Faellt der Abruf aus, ist das kein Fehlerfall: Der Hinweis erscheint
     * dann eben ohne diese Zusatzangabe.
     *
     * @param {string} platformId Kennung der Plattform
     * @param {number} maxAgeMs Wie alt ein zwischengespeicherter Stand sein darf
     * @returns {Promise<Object|null>} Der Plattform-Abschnitt der Antwort
     */
    async getStatus(platformId, maxAgeMs = 5 * 60 * 1000) {
        const cached = this._statusCache;
        if (cached && Date.now() - cached.fetchedAt < maxAgeMs) {
            return cached.platforms[platformId] || null;
        }

        // Harte Zeitgrenze. Der Aufrufer wartet auf diese Antwort, bevor er den
        // Hinweis zeichnet - ohne Grenze hängt ein `fetch` in Chrome minutenlang.
        // Das träfe ausgerechnet den Fall, in dem der Hinweis gebraucht wird:
        // Bei einer schlechten Verbindung ist das Zeitüberschreitungs-Signal
        // das auslösende, und derselbe schlechte Draht lässt diese Anfrage
        // hängen. Der Hinweis erschiene dann nie.
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), STATUS_REQUEST_TIMEOUT_MS);

        try {
            const response = await fetch(`${this.baseUrl}/api/public/status`, {
                // Ohne Anmeldedaten: Der Endpunkt ist oeffentlich, und die
                // Erweiterung soll dort keine Sitzung mitschleppen.
                credentials: 'omit',
                cache: 'no-store',
                signal: controller.signal,
            });
            if (!response.ok) return null;

            const data = await response.json();
            const platforms = {};
            for (const entry of data.platforms || []) {
                platforms[entry.platform] = entry;
            }

            this._statusCache = { fetchedAt: Date.now(), platforms };
            return platforms[platformId] || null;
        } catch {
            // Kein Netz, Zeitgrenze gerissen, blockierter Aufruf, geänderte
            // Antwort - alles kein Grund, den Hinweis ausfallen zu lassen.
            return null;
        } finally {
            clearTimeout(timer);
        }
    }

    /**
     * URL für Störungsmeldung generieren (vereinfacht - ohne subcategory)
     * @param {string|number} errorKey - Error-Key oder HTTP-Status  
     * @param {Object} options - Zusätzliche Optionen
     * @returns {string} Vollständige Report-URL
     */
    buildReportUrl(errorKey, options = {}) {
        const config = this.getErrorConfig(errorKey);
        const {
            sourceUrl = this.getCurrentUrl(),
            description = null,  // Explizite Beschreibung (meist leer)
            platform = this.defaultPlatform,
        } = options;

        const params = new URLSearchParams({
            auto: 'true',
            category: config.category,
            url: encodeURIComponent(sourceUrl),
            type: config.type,
            // Ohne diese Angabe landet jede Meldung bei der Standard-Plattform.
            // Genau das war bis 5.9.14 der Fall - eine Vinted-Stoerung wurde
            // als Kleinanzeigen-Stoerung gezaehlt.
            platform,
        });

        // Nur explizite Beschreibungen hinzufügen (nicht automatisch generieren)
        if (description && description.trim()) {
            params.set('desc', encodeURIComponent(description.trim()));
        }

        // Herkunft: wird dort nur intern ausgewertet und nirgends angezeigt.
        const client = this.getClient();
        if (client) params.set('client', client);
        const clientVersion = this.getClientVersion();
        if (clientVersion) params.set('clientVersion', clientVersion);

        return `${this.baseUrl}${this.getPlatformPath(platform)}?${params.toString()}`;
    }

    /**
     * Kanonischen Error-Key auflösen (HTTP-Status → semantischer Key),
     * damit z. B. 503 und 'service_unavailable' im Tracking nicht als
     * getrennte Events erscheinen
     * @param {string|number} errorKey - Error-Key oder HTTP-Status
     * @returns {string} Semantischer Key (Fallback: 'unknown')
     */
    getCanonicalKey(errorKey) {
        if (this.errorConfigs[errorKey]) {
            return String(errorKey);
        }
        return this.httpStatusMapping[errorKey] || 'unknown';
    }

    /**
     * Error-Konfiguration abrufen
     * @param {string|number} errorKey - Error-Key oder HTTP-Status
     * @returns {Object} Error-Konfiguration
     */
    getErrorConfig(errorKey) {
        // Direkter Key-Zugriff
        if (this.errorConfigs[errorKey]) {
            return this.errorConfigs[errorKey];
        }

        // HTTP-Status Code Mapping
        const mappedKey = this.httpStatusMapping[errorKey];
        if (mappedKey && this.errorConfigs[mappedKey]) {
            return this.errorConfigs[mappedKey];
        }

        // Fallback für unbekannte Errors
        console.warn(`KleinanzeigenStoerungsAPI: Unknown error key '${errorKey}'`);
        return {
            category: 'OTHER',
            type: 'UNKNOWN_ERROR',
            title: 'Unbekannter Fehler',
            priority: 'low'
        };
    }

    /**
     * Aktuelle URL abrufen (mit Fallback)
     * @returns {string} Aktuelle URL
     */
    getCurrentUrl() {
        if (typeof window !== 'undefined' && window.location) {
            return window.location.href;
        }
        return '';
    }

    /**
     * Analytics-Tracking (falls verfügbar)
     * @param {string|number} errorKey - Gemeldeter Error-Key
     * @param {Object} options - Report-Optionen
     */
    trackReport(errorKey, options = {}) {
        if (typeof analytics !== 'function') return;

        // Mit Plattform im Namen. Ohne sie waeren eine Vinted- und eine
        // Kleinanzeigen-Meldung in der Auswertung nicht zu unterscheiden -
        // und genau diese Aufteilung ist der Grund fuer den Umbau.
        //
        // Der Name bricht bewusst mit dem alten 'errorReported_*': Das
        // Gegenstueck auf der Erkennungsseite zaehlt jetzt etwas anderes als
        // frueher (bewertete Signale statt jedes Einzelfehlers). Beides unter
        // demselben Namen weiterzufuehren wuerde die Zeitreihe verfaelschen.
        const platform = options.platform || this.defaultPlatform;

        // Die Lage steht in der Aktion, nicht im Namen. Im Namen ergäbe sie
        // Plattform x Fehlerart x Lage - rund sechzig Einzelnamen, zwischen
        // denen sich nichts mehr vergleichen lässt. Als Aktion bleibt der Name
        // vergleichbar und die Lage trotzdem auswertbar; dasselbe Muster
        // nutzt die Erweiterung schon bei 'publish template' / 'error:bulk'.
        analytics(
            `outageReported_${platform}_${this.getCanonicalKey(errorKey)}`,
            `error:${this.statusKey(options.status)}`
        );
    }

    // ===========================================
    // CONVENIENCE METHODS - Häufige Anwendungsfälle
    // ===========================================

    /** App-Problem schnell melden */
    reportAppNotWorking(sourceUrl = null, description = null) {
        return this.reportError('app_not_working', { sourceUrl, description });
    }

    /** Website-Problem schnell melden */
    reportWebsiteNotWorking(sourceUrl = null, description = null) {
        return this.reportError('website_not_working', { sourceUrl, description });
    }

    /** Login-Problem schnell melden */
    reportLoginFailed(sourceUrl = null, description = null) {
        return this.reportError('login_failed', { sourceUrl, description });
    }

    /** IP-Blockierung schnell melden */
    reportIpBlocked(sourceUrl = null, description = null) {
        return this.reportError('ip_blocked', { sourceUrl, description });
    }

    /** Betrug schnell melden */
    reportFraud(sourceUrl = null, description = null) {
        return this.reportError('fraud_detected', { sourceUrl, description });
    }

    /** Sonstiges Problem schnell melden */
    reportOther(sourceUrl = null, description = null) {
        return this.reportError('other_problem', { sourceUrl, description });
    }

    // Legacy-Support für alte Keys
    /** @deprecated - Verwende reportLoginFailed */
    reportAccountBlocked(sourceUrl = null, description = null) {
        return this.reportError('account_blocked', { sourceUrl, description });
    }

    /** @deprecated - Verwende reportWebsiteNotWorking */
    reportServiceUnavailable(sourceUrl = null, description = null) {
        return this.reportError('service_unavailable', { sourceUrl, description });
    }

    /** @deprecated - Verwende reportWebsiteNotWorking */
    reportTimeout(sourceUrl = null, description = null) {
        return this.reportError('timeout', { sourceUrl, description });
    }

    /** HTTP-Status Code schnell melden */
    reportHttpError(statusCode, sourceUrl = null, description = null) {
        return this.reportError(statusCode, { sourceUrl, description });
    }

    // ===========================================
    // ERROR DETECTION HELPERS - Vereinfacht
    // ===========================================

    /**
     * Prüft Text auf bekannte Error-Pattern
     * @param {string} text - Zu prüfender Text
     * @returns {string|null} Erkannter Error-Key oder null
     */
    detectErrorInText(text) {
        const textLower = text.toLowerCase();

        // Error-Pattern-Mapping - vereinfacht
        const patterns = {
            // Login-Probleme
            account_blocked: [
                'konto gesperrt', 'account suspended', 'dein konto wurde gesperrt',
                'ungewöhnlichen aktivitäten', 'betrügerischen missbrauch'
            ],
            login_failed: [
                'login fehlgeschlagen', 'anmeldung nicht möglich',
                'falsche anmeldedaten', 'einloggen nicht möglich'
            ],
            browser_blocked: [
                'du wurdest gesperrt', 'browser gesperrt', 'javascript blockiert',
                'bot erkennung', 'automatisierung erkannt'
            ],

            // IP-Probleme
            ip_blocked: [
                'ip-bereich gesperrt', 'ip bereich vor', 'bergehend gesperrt',
                'zeitweilig von der nutzung', 'your ip has been blocked', 'zugriff verweigert'
            ],

            // Website-Probleme
            service_unavailable: [
                'service unavailable', 'server is temporarily unable',
                'please try again later', 'service nicht verfügbar'
            ],
            // timeout: [
            //     'timeout', 'connection timed out', 'request timeout',
            //     'zu lange gedauert', 'verbindung unterbrochen'
            // ],
            website_not_working: [
                'seite lädt nicht', 'website nicht erreichbar', 'server error'
            ],

            // App-Probleme
            app_not_working: [
                'app funktioniert nicht', 'app startet nicht', 'mobile app problem'
            ],

            // Betrug
            // fraud_detected: [
            //     'betrug', 'fake anzeige', 'scam', 'phishing', 'identitätsdiebstahl'
            // ]
        };

        // Durch alle Pattern iterieren
        for (const [errorKey, patternList] of Object.entries(patterns)) {
            for (const pattern of patternList) {
                if (textLower.includes(pattern)) {
                    return errorKey;
                }
            }
        }

        return null;
    }

    /**
     * Prüft URL auf bekannte Error-Pattern
     * @param {string} url - Zu prüfende URL
     * @returns {string|null} Erkannter Error-Key oder null
     */
    detectErrorInUrl(url) {
        const urlLower = url.toLowerCase();

        if (urlLower.includes('blocked-account') || urlLower.includes('/gesperrt')) {
            return 'account_blocked';
        }

        if (urlLower.includes('ip-blocked') || urlLower.includes('zugriff-verweigert')) {
            return 'ip_blocked';
        }

        if (urlLower.includes('login-error') || urlLower.includes('anmeldung-fehlgeschlagen')) {
            return 'login_failed';
        }

        return null;
    }

    /**
     * Automatische Error-Erkennung auf aktueller Seite
     * @returns {string|null} Erkannter Error-Key oder null
     */
    autoDetectError() {
        // URL-basierte Erkennung (höchste Priorität)
        const urlError = this.detectErrorInUrl(this.getCurrentUrl());
        if (urlError) return urlError;

        // Text-basierte Erkennung
        if (typeof document !== 'undefined') {
            const bodyText = document.body?.innerText || '';
            const textError = this.detectErrorInText(bodyText);
            if (textError) return textError;
        }

        return null;
    }

    // ===========================================
    // UTILITY METHODS
    // ===========================================

    /**
     * Alle verfügbaren Error-Keys abrufen
     * @returns {Array} Liste aller Error-Keys
     */
    getAvailableErrorKeys() {
        return Object.keys(this.errorConfigs);
    }

    /**
     * Error-Titel für einen Key abrufen
     * @param {string} errorKey - Error-Key
     * @returns {string} Benutzerfreundlicher Titel
     */
    getErrorTitle(errorKey) {
        const config = this.getErrorConfig(errorKey);
        return config.title;
    }

    /**
     * Prüft ob Error-Key bekannt ist
     * @param {string} errorKey - Zu prüfender Error-Key
     * @returns {boolean} True wenn bekannt
     */
    isValidErrorKey(errorKey) {
        return this.errorConfigs.hasOwnProperty(errorKey) ||
            this.httpStatusMapping.hasOwnProperty(errorKey);
    }
}

// Global instance für einfache Nutzung
window.KleinanzeigenStoerungsAPI = new KleinanzeigenStoerungsAPI();

// Legacy-Support: Auch als KSApi verfügbar
window.KSApi = window.KleinanzeigenStoerungsAPI;