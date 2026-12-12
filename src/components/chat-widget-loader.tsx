"use client"

import Script from "next/script"
import { usePathname } from "next/navigation"

/**
 * Hi-Vis OS chat bubble (bottom-right corner). It opens the shop's Lead Capture
 * chat, which also shows the texting consent wording carriers check for.
 * The shop key is public: it only identifies which shop the chat belongs to.
 */
const WIDGET_SRC = "https://hivisos.com/widget.js"
const SHOP_KEY = "763d6c0768f94618a456eaf0dc88d82b"

export function ChatWidgetLoader() {
  // Outside code must not run on staff pages that handle the admin key
  // and customer contact details.
  if (usePathname()?.startsWith("/admin")) return null
  return <Script src={WIDGET_SRC} data-shop={SHOP_KEY} data-color="#e2611d" strategy="lazyOnload" />
}
