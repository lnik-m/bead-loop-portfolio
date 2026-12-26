import { type RefObject, useLayoutEffect } from 'react'

// Shows the middle of the content when it does not fit into the scroll area
export const useCenterScroll = (ref: RefObject<HTMLElement | null>) => {
  useLayoutEffect(() => {
    const area = ref.current
    if (!area) return
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2
    area.scrollTop = (area.scrollHeight - area.clientHeight) / 2
  }, [ref])
}
