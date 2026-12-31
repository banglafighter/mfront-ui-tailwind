import type {WebInputFieldProps} from "mfront-ui"
import {TailwindInputFrame} from "./tailwind-input-frame.tsx"
import {UICommonUtil, useFieldHelper} from "mfront-ui"

import {TailwindInput} from "./tailwind-input.tsx"
import {TailwindTextarea} from "./tailwind-textarea.tsx"

export function TailwindInputField({name, className, label, labelNext, required, errorText, hintsText, isError, inputClassName, id, onChange, defaultValue, engine, type = "text", ...props}: WebInputFieldProps) {
    const {fieldRef, handleChange} = useFieldHelper<HTMLInputElement>({name, defaultValue, engine, onChange})
    const {fieldRef : textareaRef, handleChange: textareaHandleChange} = useFieldHelper<HTMLTextAreaElement>({name, defaultValue, engine, onChange})
    const {gridItemProps, otherProps} = UICommonUtil.extractGridItemProps(props as Record<string, any>)

    const getInputField = (labelKey: string) => {
        return (
            <TailwindInput
                aria-invalid={isError}
                name={name}
                id={labelKey}
                type={type}
                {...otherProps}
                className={inputClassName}
                ref={fieldRef}
                onChange={handleChange}
            />
        )
    }

    const getTextareaField = (labelKey: string) => {
        return (
            <TailwindTextarea
                aria-invalid={isError}
                name={name}
                id={labelKey}
                {...otherProps}
                className={inputClassName}
                ref={textareaRef}
                onChange={textareaHandleChange}
            />
        )
    }

    return (
        <TailwindInputFrame
            label={label}
            labelNext={labelNext}
            required={required}
            errorText={errorText}
            hintsText={hintsText}
            isError={isError}
            className={className}
            id={id}
            {...gridItemProps}
            element={(labelKey: string) => {
                if (type === "textarea") {
                    return getTextareaField(labelKey)
                }
                return getInputField(labelKey)
            }}
        />
    )
}
