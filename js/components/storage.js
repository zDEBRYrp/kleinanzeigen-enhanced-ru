const FreeEdition = Object.freeze({
  current: "Free", basic: false, standard: false, premium: true, premiumPlus: true,
  isPrivatePlan: false, maxTemplates: Infinity, maxSignatures: Infinity,
  Autoresponder: true, autoAdExtension: true, OneClickInsert: true, AdBulkEdit: true,
  Calendar: true, Integrations: true, ShopAutoSync: true, Import: true, ImportAssistant: true,
  FeedImport: true, FeedAutoSync: true, MessageBulkDelete: true,
  MessageBulkDeleteUnlimited: true, AdFeatures: true
});

const Storage={async set(r,e){try{return await chrome.storage.local.set({[r]:e}),e}catch(e){return console.error(`[Storage] Schreiben von "${r}" fehlgeschlagen:`,e),!1}},async setObj(r){if(!r)return!1;try{return await chrome.storage.local.set(r),!0}catch(e){return console.error(`[Storage] Schreiben von [${Object.keys(r).join(", ")}] fehlgeschlagen:`,e),!1}},async get(e=null){if(e==="user.role")return {...FreeEdition};if(e==="maxTemplates"||e==="maxSignatures")return FreeEdition[e];try{var r=await chrome.storage.local.get(e)||!1;return!e||Array.isArray(e)?r:r[e]}catch(e){return!1}},async getObj(e){if(!Array.isArray(e))return!1;try{return await chrome.storage.local.get(e)||!1}catch(e){return!1}},async remove(r){try{return await chrome.storage.local.remove(r),!0}catch(e){return console.error(`[Storage] Löschen von "${r}" fehlgeschlagen:`,e),!1}},clear(){chrome.storage.local.clear()},async cleanup(e,r){try{var t,a,o=await chrome.storage.local.get(null),c=Date.now();const n=[];for([t,a]of Object.entries(o))t.startsWith(e)&&a&&a.timestamp&&c-a.timestamp>r&&n.push(t);return 0<n.length&&(await chrome.storage.local.remove(n),console.log(`Storage cleanup: ${n.length} alte Einträge entfernt`)),n.length}catch(e){return console.error("Fehler beim Storage cleanup:",e),0}}};