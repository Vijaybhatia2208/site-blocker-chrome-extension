# Block Site Chrome Extension

A simple and elegant Chrome extension that allows you to block access to distracting websites. When you try to visit a blocked site, you'll be redirected to a beautiful custom page instead of seeing a generic error.

## Features

- 🚫 **Block websites** by domain name
- 🎨 **Beautiful blocked page** with modern gradient design and glassmorphism effects
- 💾 **Persistent storage** - your blocked sites are saved across browser sessions
- ⚡ **Fast and efficient** - uses Chrome's `declarativeNetRequest` API for native performance
- 🔒 **Privacy-focused** - all data stays local on your device

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** (toggle in top right corner)
4. Click **Load unpacked**
5. Select the `block-site` directory

## Usage

### Blocking a Site

1. Click the Block Site extension icon in your Chrome toolbar
2. Enter the domain you want to block (e.g., `facebook.com`, `twitter.com`)
3. Click the **Block** button or press Enter
4. The site will be added to your block list

### Testing the Block

1. Try to navigate to a blocked site
2. You'll be redirected to a custom "Site Blocked" page
3. The page will display which URL was blocked

### Viewing Blocked Sites

- Click the extension icon to see all currently blocked sites in the popup

## Technical Details

### Architecture

- **Manifest V3** compliant
- Uses `declarativeNetRequest` API for efficient blocking at the network layer
- Stores blocked sites using `chrome.storage.local`
- Implements redirect action to show custom blocked page

### Files

- `manifest.json` - Extension configuration and permissions
- `background.js` - Background service worker
- `popup.html` - Extension popup interface
- `popup.js` - Popup logic and blocking rule management
- `styles.css` - Popup styling
- `blocked.html` - Custom page shown when a site is blocked

### Permissions

- `declarativeNetRequest` - Required to block/redirect network requests
- `storage` - Required to save blocked sites list
- `<all_urls>` - Required to match blocking rules against any domain

## Development

### Debugging

1. Right-click the extension popup and select **Inspect**
2. Check the Console tab to see:
   - Current dynamic rules
   - Rule updates when sites are added/removed

### Domain Matching

The extension uses the `||domain` syntax for URL filtering:
- `||example.com` matches `http://example.com`, `https://example.com`, `http://www.example.com`, etc.
- Blocks only main frame requests (full page navigations)

## Troubleshooting

**Site not being blocked?**
- Ensure you entered the correct domain (e.g., `www.google.com` vs `google.com`)
- Try both with and without the `www.` prefix
- Refresh the page after adding the block rule
- Check the popup console to verify the rule was created

**Extension not loading?**
- Make sure all files are in the same directory
- Check that `manifest.json` is valid JSON
- Look for errors in `chrome://extensions`

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to submit issues or pull requests to improve the extension!
