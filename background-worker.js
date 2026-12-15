//Prepare Background Scripts
try {
    importScripts(
        "js/components/config.js",
        "js/components/globals.js",
        "js/libs/localforage.min.js",
        "js/components/forage.js",
        "js/components/storage.js",
        "js/components/quota-counter.js",
        "js/libs/xml-parser.js",
        "js/components/helper.js",
        "js/components/website-access.js",
        "js/components/ka-transaction-fields.js",
        "js/components/ka-bundle-selection.js",
        "js/components/ad-slots.js",
        "js/components/category-constants.js",
        "js/components/feed-import-config.js",
        "js/components/cloud.js",
        "js/dashboard/components/product-platform-status.js",
        "js/libs/lodash.js",
        "js/components/analytics-page-type.js",
        "js/background/analytics.js",
        "js/background/pro-package-usage.js",
        "js/background/value-metrics.js",
        "js/dashboard/components/mobile-api.js",
        "js/components/user.js",
        "js/dashboard/components/conversation.js",
        "js/components/message-delete-quota.js",
        "js/components/ad.js",
        "js/components/template.js",
        "js/components/scheduled_ad.js",
        "js/background/alarm_background.js",
        "js/background/dashboard-tab.js",
        "js/background/ad-auto-extend.js",
        "js/background/graphmetrics.js",
        "js/background/notification.js",
        "js/background/saved_search.js",
        "js/background/queue.js",
        "js/background/ad-worker.js",
        "js/background/autoresponder.js",
        "js/background/vinted-worker.js",
        "js/background/willhaben-worker.js",
        "js/background/offscreen-manager.js",
        "js/libs/papaparse.min.js",
        // xlsx.full.min.js (~860 KB) wird eager geladen, weil Chrome MV3
        // Runtime-importScripts() in Service Workern nicht zuverlaessig
        // unterstuetzt (Chrome wirft nach dem ersten Event-Loop-Turn).
        "js/libs/xlsx.full.min.js",
        "js/dashboard/components/import-assistant-parsers.js",
        "js/background/shop-sync-engine.js",
        "js/background/shop-ai-creator.js",
        "js/background/shop-autosync.js",
        "js/background/feed-sync-engine.js",
        "js/background/feed-autosync.js",
        "js/background/template-cloud-sync.js",
        "js/background/lazy-libs-worker.js",
        "js/background/install-inventory-worker.js",
        "js/background/v6-handover.js"
    );
    User.initLocalFeatures();
    importScripts(
        "js/background/listeners.js",
        "js/background/facebook-worker.js"
    );
} catch (e) {
    console.log(e);
}
