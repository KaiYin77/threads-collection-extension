import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText } from 'lucide-react'

function collectAndFormatPosts() {
  // Threads post card containers
  const posts = document.querySelectorAll('div[data-pressable-container="true"]');

  if (posts.length === 0) {
    return "❌ 沒抓到貼文元素（Threads DOM 已更新，請滑動一下頁面再試）";
  }

  let formatted = "";

  posts.forEach((post) => {
    // Get author
    const author =
      (post.querySelector('a[href*="/@"] span') as HTMLElement)?.innerText ||
      "Unknown Author";

    // Get time
    const date =
      (post.querySelector("time") as HTMLElement)?.innerText || "Unknown Date";

    // Get post content
    let content = "";
    const textNodes = post.querySelectorAll('span[dir="auto"], div[dir="auto"]');

    textNodes.forEach((node) => {
      const text = (node as HTMLElement).innerText?.trim();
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

export default function Popup() {
  const [output, setOutput] = useState('')
  const [isCollecting, setIsCollecting] = useState(false)

  const handleCollect = async () => {
    setIsCollecting(true)

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })

      if (!tab.id) {
        setOutput("❌ 無法取得當前分頁")
        setIsCollecting(false)
        return
      }

      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: "MAIN",
        func: collectAndFormatPosts
      })

      if (!results || !results[0] || !results[0].result) {
        setOutput("❌ 無法讀取貼文，請確定你在作者主頁")
      } else {
        setOutput(results[0].result as string)
      }
    } catch (error) {
      setOutput(`❌ 發生錯誤: ${error instanceof Error ? error.message : String(error)}`)
    } finally {
      setIsCollecting(false)
    }
  }

  return (
    <div className="w-[360px] h-[500px] p-4">
      <Card className="h-full flex flex-col">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-5 w-5" />
            Collected Posts
          </CardTitle>
          <CardDescription>
            Collect all posts from the current Threads page
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col gap-3">
          <Button
            onClick={handleCollect}
            disabled={isCollecting}
            className="w-full"
          >
            {isCollecting ? 'Collecting...' : 'Collect Posts'}
          </Button>

          <Textarea
            value={output}
            readOnly
            placeholder="Posts will appear here..."
            className="flex-1 font-mono text-xs resize-none"
          />

          <div className="text-xs text-center text-muted-foreground">
            Threads Collector Extension
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
