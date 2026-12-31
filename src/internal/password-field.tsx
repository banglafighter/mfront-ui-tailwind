import type {WebFieldGroupProps, WebFieldGroupItemProps} from "mfront-ui"
import {TailwindFieldGroup} from "../components/tailwind-field-group.tsx"
import type { UINode } from "mfront-core"
import {Eye, EyeOff} from "lucide-react"
import {Button} from "mfront-ui"

export default function PasswordField({name, groupType, type, engine, ...props}: WebFieldGroupProps) {
    const togglePassword = () => {
        if (!engine) {
            return;
        }

        let fieldSpec = engine.getSpec<WebFieldGroupProps>(name)
        if (!fieldSpec) {
            return
        }

        if (fieldSpec.type === "text") {
            fieldSpec.type = "password"
        } else {
            fieldSpec.type = "text"
        }

        fieldSpec.endOrBottomItems = getPasswordIcon()
        engine.updateInputFieldSpec(fieldSpec, true)
    }

    const getPasswordIcon = (): WebFieldGroupItemProps[] => {
        let passwordIcon: UINode =  <Eye/>
        if (type === "password") {
            passwordIcon =  <EyeOff/>
        }
        return [{itemType: "node", content: (<Button aria-label={type === "password" ? "Show password" : "Hide password"} onClick={togglePassword} variant={"ghost"} size={"iconSm"}>{passwordIcon}</Button>)}]
    }

    return (<TailwindFieldGroup
        {...props}
        key={type}
        type={type}
        engine={engine}
        name={name}
        groupType={"text"}
        endOrBottomItems={getPasswordIcon()}
    />)
}
