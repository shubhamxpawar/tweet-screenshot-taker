# 🐦 Tweet Screenshot Taker

A free Chrome extension for lazy X users that lets you copy any tweet as a clean image with just one click, no cropping, no hassle

![Demo](https://i.ibb.co/mFhGsfKg/Untitled-design.png)

---

## What it does

Adds a small copy button to every tweet. Click it and the tweet is instantly copied to your clipboard as an image, ready to paste anywhere (WhatsApp, Notion, Discord, etc)

- One click to copy
- Clean image - no UI clutter
- Works on all tweets
- Free and open source

---

## 📦 Installation

Chrome does not allow installing extensions from outside the Chrome Web Store in the normal way, so you need to follow these steps. It takes less than a minute

### Steps 
---
### 1) <u>Download the extension </u>

1. Click the green **Code** button at the top of this page
2. Click **Download ZIP**
3. Once downloaded, **right click** the ZIP file and click **Extract All**
4. Choose a location you'll remember (like your Desktop)
5. Click **Extract**

> ⚠️ Important: Don't delete or move this folder after installing, Chrome needs it to stay in place.

---

### 2) <u> Open Chrome Extensions </u>

1. Open **Google Chrome** or any browser
2. Open "Extensions" using the menu _OR_
3. In the address bar at the top, type: and enter
   ```
   chrome://extensions
   ```

---

### <u> 3) Enable Developer Mode </u>

Look for the **Developer mode** toggle in the **top right corner** of the page and turn it **ON**.

You'll see some new buttons appear at the top left.

---

### <u> 4) Load the extension </u>

1. Click the **Load unpacked** button (top left)
2. A file picker window will open
3. Navigate to where you extracted the ZIP
4. Open the folder called **tweet-screenshot-taker-main**
5. Click **Select Folder**

You should now see **Tweet Screenshot Taker** appear in your extensions list

---

## How to use

1. Go to [x.com](https://x.com)
2. Find any tweet you want to copy
3. Look for the **copy icon** in the tweet's action bar (next to Like, Retweet, etc.)
4. Click it and Wait for the ✅, the tweet image is now in your clipboard
6. Go anywhere and press **Ctrl + V** to paste it

---

## Troubleshooting

**The button doesn't appear on tweets**
- Make sure Developer Mode is ON in `chrome://extensions`
- Try refreshing the x.com page
- Try disabling and re-enabling the extension

**It copies but the image is blank**
- Make sure the tweet is fully visible on screen when you click the button
- Scroll so the tweet isn't cut off at the top or bottom

---

## Privacy

This extension:
- Works entirely on your device, does NOT collect any data or send anything to any server
- Does not track you in any way

The only permissions it uses are:
- **Clipboard** : to copy the image
- **Active Tab** : to take a screenshot of the current tab

---
## Verify it yourself

This project is completely open source so every line of code is visible. If you are unsure about the safety or privacy of this extension, you are welcome to read through the source code yourself before installing.

If you are not sure what to look for, the two most important files are:
- **`content.js`** - everything the extension does on the x.com page
- **`background.js`** - the only other script, which just takes a screenshot of the current tab when you click the button

No data ever leaves your device.

---


## Built with

- Plain JavaScript (no frameworks) _(just ~100 LOC)_
- Chrome Extensions API (Manifest V3)

---

## 📄 License

MIT  - free to use, modify, and share.
