import type {WebSidebarContexProps, WebSidebarProviderProps} from "mfront-ui"
import {mergeWind} from "../common/tailwind-utils.ts"

import { createContext, type CSSProperties, useCallback, useContext, useEffect, useMemo, useState } from "mfront-runtime"
import {MFrontException} from "mfront-core"
import {useUIUtil} from "mfront-ui"

const SidebarContext = createContext<WebSidebarContexProps | null>(null)

export function useSidebarContext() {
    const context = useContext(SidebarContext)
    if (!context) {
        throw new MFrontException("useSidebar must be used within a SidebarProvider.")
    }

    return context
}

export function TailwindSidebarProvider(
    {
        className,
        isOpen,
        defaultState = "expanded",
        stateStoreName = "sidebar-state",
        sidebarWidth = "16rem",
        sidebarWidthMobile = "18rem",
        sidebarIconWidth = "3rem",
        sidebarShortcutKey = "b",
        children,
        style,
        onOpenChange,
        ...props
    }: WebSidebarProviderProps) {
    const {isMobile} = useUIUtil()
    const [mobileOpenState, setMobileOpenState] = useState<boolean>(false)

    // Check state already saved on memory
    const storedOpenState = localStorage.getItem(stateStoreName)
    let defaultOpenState = defaultState === "expanded"
    if (storedOpenState !== null) {
        defaultOpenState = storedOpenState === "true"
    }
    const [internalOpenState, setInternalOpenState] = useState<boolean>(defaultOpenState)

    const currentOpenState = isOpen ?? internalOpenState
    const handleOtherOpenState = useCallback((state: boolean) => {
        if (onOpenChange) {
            onOpenChange(state)
        }
        setInternalOpenState(state)
        localStorage.setItem(stateStoreName, `${state}`)
    }, [onOpenChange, stateStoreName])

    const toggleSidebar = useCallback(() => {
        return isMobile ? setMobileOpenState((openState) => !openState) : handleOtherOpenState(!currentOpenState)
    }, [isMobile, currentOpenState, handleOtherOpenState])

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === sidebarShortcutKey && (event.metaKey || event.ctrlKey)) {
                event.preventDefault()
                toggleSidebar()
            }
        }
        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [toggleSidebar, sidebarShortcutKey])

    const stateName = currentOpenState ? "expanded" : "collapsed"
    const contextValue = useMemo<WebSidebarContexProps>(() => (
        {
            isMobile,
            toggleSidebar,
            mobileOpenState,
            setMobileOpenState,
            stateName,
            currentOpenState,
            sidebarWidth,
            sidebarIconWidth,
            sidebarWidthMobile
        }
    ), [stateName, currentOpenState, isMobile, toggleSidebar, handleOtherOpenState, mobileOpenState, setMobileOpenState])

    return (
        <SidebarContext.Provider value={contextValue}>
            <div
                data-tag={"sidebar-provider"}
                style={
                    {
                        "--sidebar-width": sidebarWidth,
                        "--sidebar-width-icon": sidebarIconWidth,
                        ...style,
                    } as CSSProperties
                }
                className={mergeWind(
                    "group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar",
                    className
                )}
                {...props}
            >
                {children}
            </div>
        </SidebarContext.Provider>
    )
}
