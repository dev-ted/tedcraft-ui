import type { ComponentType } from "react"

import BadgeDemo from "./badge-demo"
import BadgeLink from "./badge-link"
import BadgeVariants from "./badge-variants"
import ButtonDemo from "./button-demo"
import ButtonDisabled from "./button-disabled"
import ButtonLink from "./button-link"
import ButtonPending from "./button-pending"
import ButtonSizes from "./button-sizes"
import ButtonVariants from "./button-variants"
import CardDemo from "./card-demo"
import CardSimple from "./card-simple"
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
import ProgressDemo from "./progress-demo"
import ProgressIndeterminate from "./progress-indeterminate"
import ProgressSteps from "./progress-steps"
import RadioGroupDemo from "./radio-group-demo"
import RadioGroupDescription from "./radio-group-description"
import RadioGroupDisabled from "./radio-group-disabled"
import SwitchDemo from "./switch-demo"
import SwitchDescription from "./switch-description"
import SwitchDisabled from "./switch-disabled"
import TextareaAutoResize from "./textarea-auto-resize"
import TextareaCount from "./textarea-count"
import TextareaDemo from "./textarea-demo"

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
  "badge-demo": BadgeDemo,
  "badge-link": BadgeLink,
  "badge-variants": BadgeVariants,
  "card-demo": CardDemo,
  "card-simple": CardSimple,
  "progress-demo": ProgressDemo,
  "progress-indeterminate": ProgressIndeterminate,
  "progress-steps": ProgressSteps,
  "radio-group-demo": RadioGroupDemo,
  "radio-group-description": RadioGroupDescription,
  "radio-group-disabled": RadioGroupDisabled,
  "textarea-auto-resize": TextareaAutoResize,
  "textarea-count": TextareaCount,
  "textarea-demo": TextareaDemo,
}
