// Adds DOM matchers like toBeInTheDocument(), toHaveAttribute(), toHaveTextContent()
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Unmount everything rendered by a test so the next test starts with an empty page
afterEach(() => {
  cleanup()
})
