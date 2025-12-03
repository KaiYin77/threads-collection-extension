document.getElementById("collect").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript(
    {
      target: { tabId: tab.id },
      world: "MAIN",
      func: collectAndFormatPosts
    },
    (results) => {
      if (!results || !results[0] || !results[0].result) {
        document.getElementById("output").value =
          "❌ 無法讀取貼文，請確定你在作者主頁";
        return;
      }

      document.getElementById("output").value = results[0].result;
    }
  );
});

function collectAndFormatPosts() {
  // Threads 的貼文卡片容器
  const posts = document.querySelectorAll('div[data-pressable-container="true"]');

  if (posts.length === 0) {
    return "❌ 沒抓到貼文元素（Threads DOM 已更新，請滑動一下頁面再試）";
  }

  let formatted = "";

  posts.forEach((post) => {
    // 抓作者
    const author =
      post.querySelector('a[href*="/@"] span')?.innerText ||
      "Unknown Author";

    // 抓時間
    const date =
      post.querySelector("time")?.innerText || "Unknown Date";

    // 抓貼文內容
    let content = "";
    const textNodes = post.querySelectorAll('span[dir="auto"], div[dir="auto"]');

    textNodes.forEach((node) => {
      const text = node.innerText?.trim();
      if (text && text.length > 0) {
        content += text + "\n";
      }
    });

    content = content.trim();
    if (!content) return;

    formatted += `${author} ${date}\n${content}\n---\n`;
  });

  return formatted.trim();
}
