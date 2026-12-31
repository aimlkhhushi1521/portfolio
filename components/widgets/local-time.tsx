'use client'

import { useEffect, useState } from 'react'

const formatter = (timeZone: string) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })

export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const fmt = formatter(timeZone)
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return (
    <time className="font-mono text-2xl font-bold tabular-nums text-foreground" suppressHydrationWarning>
      {time ?? '--:--:--'}
    </time>
  )
}
