import type { ComponentType } from "react"

import ButtonDemo from "./button-demo"
import ButtonDisabled from "./button-disabled"
import ButtonLink from "./button-link"
import ButtonPending from "./button-pending"
import ButtonSizes from "./button-sizes"
import ButtonVariants from "./button-variants"
import CheckboxDemo from "./checkbox-demo"
import CheckboxDescription from "./checkbox-description"
import CheckboxDisabled from "./checkbox-disabled"
import CheckboxGroup from "./checkbox-group"
import FieldDemo from "./field-demo"
import FieldFieldset from "./field-fieldset"
import FieldValidation from "./field-validation"
import InputDemo from "./input-demo"
import InputDisabled from "./input-disabled"
import InputField from "./input-field"
import InputGroup from "./input-group"
import LabelDemo from "./label-demo"
import LabelHtmlFor from "./label-html-for"
import SwitchDemo from "./switch-demo"
import SwitchDescription from "./switch-description"
import SwitchDisabled from "./switch-disabled"

/** Live examples shown by <ComponentPreview name="..." /> in the docs. */
export const examples: Record<string, ComponentType> = {
  "button-demo": ButtonDemo,
  "button-variants": ButtonVariants,
  "button-sizes": ButtonSizes,
  "button-pending": ButtonPending,
  "button-disabled": ButtonDisabled,
  "button-link": ButtonLink,
  "input-demo": InputDemo,
  "input-field": InputField,
  "input-group": InputGroup,
  "input-disabled": InputDisabled,
  "label-demo": LabelDemo,
  "label-html-for": LabelHtmlFor,
  "field-demo": FieldDemo,
  "field-validation": FieldValidation,
  "field-fieldset": FieldFieldset,
  "checkbox-demo": CheckboxDemo,
  "checkbox-description": CheckboxDescription,
  "checkbox-group": CheckboxGroup,
  "checkbox-disabled": CheckboxDisabled,
  "switch-demo": SwitchDemo,
  "switch-description": SwitchDescription,
  "switch-disabled": SwitchDisabled,
}
