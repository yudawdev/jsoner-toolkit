// Background service worker for JSONer Chrome Extension

// Handle extension icon click
chrome.action.onClicked.addListener(async (tab) => {
    // Skip chrome:// and other restricted URLs
    if (!tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://') || tab.url.startsWith('edge://') || tab.url.startsWith('about:')) {
        console.log('Cannot inject into this page:', tab.url);
        return;
    }

    try {
        // First, try to send message to existing content script
        await chrome.tabs.sendMessage(tab.id, { action: 'togglePanel' });
    } catch (error) {
        // Content script not loaded, inject it first
        console.log('Content script not found, injecting...');

        try {
            // Inject CSS
            await chrome.scripting.insertCSS({
                target: { tabId: tab.id },
                files: ['content.css']
            });

            // Inject JS
            await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                files: ['content.js']
            });

            // Wait a bit for the script to initialize, then send toggle message
            setTimeout(async () => {
                try {
                    await chrome.tabs.sendMessage(tab.id, { action: 'togglePanel' });
                } catch (e) {
                    console.error('Failed to toggle panel after injection:', e);
                }
            }, 100);
        } catch (injectError) {
            console.error('Failed to inject content script:', injectError);
        }
    }
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getStorage') {
        chrome.storage.local.get(request.keys, (result) => {
            sendResponse(result);
        });
        return true; // Required for async response
    }

    if (request.action === 'setStorage') {
        chrome.storage.local.set(request.data, () => {
            sendResponse({ success: true });
        });
        return true;
    }
});
