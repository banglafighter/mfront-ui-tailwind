import type {WebSidebarTogglerProps} from "mfront-ui"
import {mergeWind} from "../common/tailwind-utils.ts"
import {useSidebarContext} from "./tailwind-sidebar-provider.tsx"
import {TailwindButton} from "./tailwind-button.tsx"
import {PanelLeftIcon} from "lucide-react"

export function TailwindSidebarToggler({className, iconContent, onClick}: WebSidebarTogglerProps) {
    const {toggleSidebar} = useSidebarContext()
    return (
        <TailwindButton
            data-sidebar="trigger"
            data-tag="sidebar-trigger"
            variant="ghost"
            size="icon"
            className={mergeWind("size-7", className)}
            onClick={(event) => {
                onClick?.()
                toggleSidebar()
            }}
        >
            {iconContent ?? <PanelLeftIcon/>}
            <span className="sr-only">Toggle Sidebar</span>
        </TailwindButton>
    )
}
