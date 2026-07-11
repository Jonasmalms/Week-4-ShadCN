"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image, { type StaticImageData } from "next/image"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type CurrencyAccount = {
  code: string
  label: string
  accountId: string
  balance: string
  flag: StaticImageData
}

type ThumbState = {
  left: number
  width: number
  visible: boolean
}

export function CurrencyCardCarousel({
  accounts,
}: {
  accounts: CurrencyAccount[]
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [thumb, setThumb] = useState<ThumbState>({
    left: 0,
    width: 0,
    visible: false,
  })

  const updateThumb = useCallback(() => {
    const el = scrollRef.current
    if (!el) return

    const { scrollLeft, scrollWidth, clientWidth } = el
    const hasOverflow = scrollWidth > clientWidth + 1

    if (!hasOverflow) {
      setThumb({ left: 0, width: 0, visible: false })
      return
    }

    const width = Math.max((clientWidth / scrollWidth) * clientWidth, 24)
    const maxScroll = scrollWidth - clientWidth
    const maxLeft = clientWidth - width
    const left = maxScroll > 0 ? (scrollLeft / maxScroll) * maxLeft : 0

    setThumb({ left, width, visible: true })
  }, [])

  useEffect(() => {
    updateThumb()

    const el = scrollRef.current
    if (!el) return

    const resizeObserver = new ResizeObserver(updateThumb)
    resizeObserver.observe(el)
    window.addEventListener("resize", updateThumb)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener("resize", updateThumb)
    }
  }, [updateThumb, accounts])

  return (
    <section className="group relative">
      <div
        ref={scrollRef}
        onScroll={updateThumb}
        className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max gap-3">
          {accounts.map((account) => (
            <Card key={account.code} className="bg-card">
              <CardHeader className="flex flex-row items-center justify-start space-y-0">
                <Image
                  src={account.flag}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 rounded-full object-cover"
                  aria-hidden
                />
                <CardTitle className="text-base font-medium">
                  {account.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <p className="text-xs text-muted-foreground">
                  Account - {account.accountId}
                </p>
                <p className="text-2xl font-bold">{account.balance}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {thumb.visible && (
        <div
          className="pointer-events-none absolute inset-x-0 -bottom-2.5 h-1.5 opacity-0 transition-opacity group-hover:opacity-100"
          aria-hidden
        >
          <div
            className="absolute top-0 h-full rounded-full bg-border"
            style={{ left: thumb.left, width: thumb.width }}
          />
        </div>
      )}
    </section>
  )
}
