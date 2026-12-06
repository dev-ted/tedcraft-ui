import type { ComponentType } from "react"

import ButtonDemo from "./button-demo"
import ButtonDisabled from "./button-disabled"
import ButtonLink from "./button-link"
import ButtonPending from "./button-pending"
import ButtonSizes from "./button-sizes"
import ButtonVariants from "./button-variants"

/** Live examples shown by <ComponentPreview name="..." /> in the docs. */
export const examples: Record<string, ComponentType> = {
  "button-demo": ButtonDemo,
  "button-variants": ButtonVariants,
  "button-sizes": ButtonSizes,
  "button-pending": ButtonPending,
  "button-disabled": ButtonDisabled,
  "button-link": ButtonLink,
}
