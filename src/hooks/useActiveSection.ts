import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const offset = 140
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2

      if (atBottom) {
        setActive(ids[ids.length - 1] ?? '')
        return
      }

      let current = ''

      for (const id of ids) {
        const section = document.getElementById(id)
        if (!section) continue
        if (section.getBoundingClientRect().top <= offset) {
          current = id
        }
      }

      setActive(current)
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return active
}
