document.addEventListener('DOMContentLoaded', () => {
    const siteInput = document.getElementById('siteInput');
    const addBtn = document.getElementById('addBtn');
    const siteList = document.getElementById('siteList');

    updateUI();

    addBtn.addEventListener('click', () => {
        const input = siteInput.value.trim();
        if (input) {
            const domain = parseDomain(input);
            if (domain) {
                addSite(domain);
                siteInput.value = '';
            } else {
                alert("Please enter a valid domain (e.g., example.com)");
            }
        }
    });

    siteInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addBtn.click();
        }
    });
});

function parseDomain(input) {
    try {
        // Handle inputs without protocol by adding https:// temporarly for URL parsing
        let urlStr = input;
        if (!/^https?:\/\//i.test(urlStr)) {
            urlStr = 'https://' + urlStr;
        }
        const url = new URL(urlStr);
        return url.hostname;
    } catch (e) {
        return null;
    }
}

async function updateUI() {
    const { blockedSites } = await chrome.storage.local.get('blockedSites');
    const sites = blockedSites || [];
    const siteList = document.getElementById('siteList');
    siteList.innerHTML = '';

    sites.forEach(site => {
        const li = document.createElement('li');
        li.textContent = site;
        
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'remove-btn';
        removeBtn.onclick = () => removeSite(site);
        
        // li.appendChild(removeBtn);
        siteList.appendChild(li);
    });
    
    // Log rules for debugging purposes (open popup inspect console to see)
    const rules = await chrome.declarativeNetRequest.getDynamicRules();
    console.log("Current Dynamic Rules:", rules);
}

async function addSite(domain) {
    const { blockedSites } = await chrome.storage.local.get('blockedSites');
    const sites = blockedSites || [];
    
    if (!sites.includes(domain)) {
        sites.push(domain);
        await chrome.storage.local.set({ blockedSites: sites });
        await updateBlockingRules(sites);
        await updateUI();
        
        // Optional: Reload tabs to apply blocking immediately if they are open?
        // Blocking usually happens on navigation.
    }
}

async function removeSite(domain) {
    const { blockedSites } = await chrome.storage.local.get('blockedSites');
    let sites = blockedSites || [];
    
    sites = sites.filter(s => s !== domain);
    await chrome.storage.local.set({ blockedSites: sites });
    await updateBlockingRules(sites);
    await updateUI();
}

async function updateBlockingRules(sites) {
    const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
    const existingRuleIds = existingRules.map(rule => rule.id);

    const newRules = sites.map((site, index) => {
        return {
            "id": index + 1,
            "priority": 1,
            "action": { 
                "type": "redirect",
                "redirect": {
                    "extensionPath": "/blocked.html"
                }
            },
            "condition": {
                // Using urlFilter with || matches the start of the domain
                // e.g. ||example.com will match http://example.com, https://example.com, etc.
                "urlFilter": `||${site}`, 
                "resourceTypes": ["main_frame"]
            }
        };
    });

    await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: existingRuleIds,
        addRules: newRules
    });
    console.log("Updated rules:", newRules);
}
