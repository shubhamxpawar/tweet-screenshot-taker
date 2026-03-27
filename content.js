function addCopyButton(tweet) {
  if (tweet.querySelector(".tweet-copy-btn")) return;

  const copyIcon = chrome.runtime.getURL("icons/copy.svg");
  const loadingIcon = chrome.runtime.getURL("icons/loading.svg");
  const doneIcon = chrome.runtime.getURL("icons/done.svg");

  const btn = document.createElement("button");
  btn.className = "tweet-copy-btn";
  btn.title = "Copy tweet as image";
  btn.innerHTML = `<img src="${copyIcon}" width="18" height="18" />`;

  btn.addEventListener("click", async (e) => {
    e.stopPropagation();
    e.preventDefault();

    const tweetCard = tweet.closest("article") || tweet;
    const rect = tweetCard.getBoundingClientRect();

    btn.classList.add("loading");
    btn.innerHTML = `<img src="${loadingIcon}" width="18" height="18" />`;

    // Elements to hide during screenshot
    const selectorsToHide = [
      ".tweet-copy-btn-wrapper",
      '[data-testid="tweet-share-button"]',
      '[data-testid="bookmarkShare"]',
      '[aria-label="Grok actions"]',
      '[data-testid="grok-button"]',
      'button[aria-label="More"]',
    ];

    const hiddenEls = [];
    selectorsToHide.forEach(sel => {
      tweetCard.querySelectorAll(sel).forEach(el => {
        el.style.visibility = "hidden";
        hiddenEls.push(el);
      });
      document.querySelectorAll(sel).forEach(el => {
        if (tweetCard.contains(el) && !hiddenEls.includes(el)) {
          el.style.visibility = "hidden";
          hiddenEls.push(el);
        }
      });
    });

    await new Promise(res => setTimeout(res, 100));

    try {
      const { dataUrl, error } = await chrome.runtime.sendMessage({ action: "screenshot" });

      if (error) throw new Error(error);

      const img = new Image();
      img.src = dataUrl;
      await new Promise(res => img.onload = res);

      // const dpr = window.devicePixelRatio || 1;

      // scale rect by dpr to match
      const scaleX = img.naturalWidth / window.innerWidth;
      const scaleY = img.naturalHeight / window.innerHeight;

      const canvas = document.createElement("canvas");
      canvas.width = rect.width * scaleX;
      canvas.height = rect.height * scaleY;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(
        img,
        rect.left * scaleX, rect.top * scaleY,
        rect.width * scaleX, rect.height * scaleY,
        0, 0,
        rect.width * scaleX, rect.height * scaleY
      );

      canvas.toBlob(async (blob) => {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob })
        ]);
        btn.innerHTML = `<img src="${doneIcon}" width="18" height="18" />`;
        setTimeout(() => {
          btn.innerHTML = `<img src="${copyIcon}" width="18" height="18" />`;
          btn.classList.remove("loading");
        }, 2000);
      }, "image/png");

    } catch (err) {
      console.error("Screenshot failed:", err.message || err);
      btn.innerHTML = `<img src="${copyIcon}" width="18" height="18" />`;
      btn.classList.remove("loading");
    } finally {
      hiddenEls.forEach(el => el.style.visibility = "");
    }
  });

  const actionBar = tweet.querySelector('[role="group"]');
  if (actionBar) {
    const wrapper = document.createElement("div");
    wrapper.className = "tweet-copy-btn-wrapper";
    wrapper.appendChild(btn);
    actionBar.appendChild(wrapper);
  }
}

const observer = new MutationObserver(() => {
  document.querySelectorAll("article").forEach(addCopyButton);
});

observer.observe(document.body, { childList: true, subtree: true });
document.querySelectorAll("article").forEach(addCopyButton);