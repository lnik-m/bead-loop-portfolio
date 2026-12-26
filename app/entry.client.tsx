import { startTransition, StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { HydratedRouter } from 'react-router/dom'

// Netlify injects an HTML comment surrounded by line breaks into <head>.
// React treats these text nodes as a hydration mismatch (error #418), so
// everything that is not an element is removed before hydration
Array.from(document.head.childNodes).forEach(node => {
  if (node.nodeType !== Node.ELEMENT_NODE) node.remove()
})

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>
  )
})
