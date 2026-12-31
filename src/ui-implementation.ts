import type {UIActionSpec, UIAdapterData, UIComponentSpec} from "mfront-ui"
import {tailwindToastAction, TailwindToastBox} from "./components/tailwind-toast-box.tsx"
import {TailwindButton} from "./components/tailwind-button.tsx"
import {TailwindSeparator} from "./components/tailwind-separator.tsx"
import {TailwindButtonGroup} from "./components/tailwind-button-group.tsx"
import {TailwindLoader} from "./components/tailwind-loader.tsx"
import {
    TailwindCard,
    TailwindCardAction,
    TailwindCardBody,
    TailwindCardFooter,
    TailwindCardHeader,
    TailwindCardSubTitle,
    TailwindCardTitle
} from "./components/tailwind-card.tsx"
import {TailwindGrid} from "./components/tailwind-grid.tsx"
import {TailwindGridItem} from "./components/tailwind-grid-item.tsx"
import {TailwindInputFrame} from "./components/tailwind-input-frame.tsx"
import {TailwindInput} from "./components/tailwind-input.tsx"
import {TailwindInputField} from "./components/tailwind-input-field.tsx"
import TailwindFieldGenerator from "./components/tailwind-field-generator.tsx"
import {TailwindTextarea} from "./components/tailwind-textarea.tsx"
import {TailwindFieldGroup} from "./components/tailwind-field-group.tsx"
import {TailwindSelectField} from "./components/tailwind-select-field.tsx"
import {TailwindDropdown} from "./components/tailwind-dropdown.tsx"
import {TailwindSidebar} from "./components/tailwind-sidebar.tsx"
import {TailwindSidebarContent} from "./components/tailwind-sidebar-content.tsx"
import {TailwindSidebarProvider} from "./components/tailwind-sidebar-provider.tsx"
import {TailwindSidebarToggler} from "./components/tailwind-sidebar-toggler.tsx"
import {
    TailwindDialog,
    TailwindDialogBody,
    TailwindDialogFooter, TailwindDialogGenerator,
    TailwindDialogHeader, TailwindDialogSubTitle,
    TailwindDialogTitle
} from "./components/tailwind-dialog.tsx"
import {TailwindImage} from "./components/tailwind-image.tsx"
import {TailwindTab} from "./components/tailwind-tab.tsx"
import {
    TailwindTable,
    TailwindTBody,
    TailwindTD,
    TailwindTFoot,
    TailwindTH,
    TailwindTHead,
    TailwindTR
} from "./components/tailwind-table.tsx"
import {TailwindTableGenerator} from "./components/tailwind-table-generator.tsx"
import {TailwindPagination} from "./components/tailwind-pagination.tsx"
import {TailwindFileField} from "./components/tailwind-file-field.tsx"
import {TailwindCheckField} from "./components/tailwind-check-field.tsx"
import {TailwindPopover} from "./components/tailwind-popover.tsx"
import {TailwindCalendar} from "./components/tailwind-calendar.tsx"
import {TailwindBadge} from "./components/tailwind-badge.tsx"
import {TailwindDateTimeField} from "./components/tailwind-date-time-field.tsx"
import {TailwindAccordion} from "./components/tailwind-accordion.tsx"
import {
    TailwindItem,
    TailwindItemAction,
    TailwindItemBody, TailwindItemMedia,
    TailwindItemSubTitle,
    TailwindItemTitle
} from "./components/tailwind-item.tsx"
import {TailwindRadioButtonField} from "./components/tailwind-radio-button-field.tsx"
import { TailwindCamera } from "./components/tailwind-camera.tsx"

export const TailwindUIComponent: Omit<UIComponentSpec, "Carousel"> = {
    Accordion: TailwindAccordion,
    ToastBox: TailwindToastBox,
    Button: TailwindButton,
    Separator: TailwindSeparator,
    ButtonGroup: TailwindButtonGroup,
    Badge: TailwindBadge,
    Loader: TailwindLoader,

    Card: TailwindCard,
    CardHeader: TailwindCardHeader,
    CardFooter: TailwindCardFooter,
    CardBody: TailwindCardBody,
    CardTitle: TailwindCardTitle,
    CardSubTitle: TailwindCardSubTitle,
    CardAction: TailwindCardAction,

    Item: TailwindItem,
    ItemBody: TailwindItemBody,
    ItemTitle: TailwindItemTitle,
    ItemSubTitle: TailwindItemSubTitle,
    ItemAction: TailwindItemAction,
    ItemMedia: TailwindItemMedia,

    Grid: TailwindGrid,
    GridItem: TailwindGridItem,

    InputFrame: TailwindInputFrame,
    InputField: TailwindInputField,
    Input: TailwindInput,
    FieldGroup: TailwindFieldGroup,
    FieldGenerator: TailwindFieldGenerator,
    Textarea: TailwindTextarea,
    SelectField: TailwindSelectField,
    FileField: TailwindFileField,
    CheckField: TailwindCheckField,
    RadioButtonField: TailwindRadioButtonField,
    Dropdown: TailwindDropdown,
    Popover: TailwindPopover,

    Sidebar: TailwindSidebar,
    SidebarContent: TailwindSidebarContent,
    SidebarProvider: TailwindSidebarProvider,
    SidebarToggler: TailwindSidebarToggler,

    Dialog: TailwindDialog,
    DialogHeader: TailwindDialogHeader,
    DialogFooter: TailwindDialogFooter,
    DialogBody: TailwindDialogBody,
    DialogTitle: TailwindDialogTitle,
    DialogSubTitle: TailwindDialogSubTitle,
    DialogGenerator: TailwindDialogGenerator,

    Image: TailwindImage,
    Tab: TailwindTab,

    Table: TailwindTable,
    THead: TailwindTHead,
    TFoot: TailwindTFoot,
    TBody: TailwindTBody,
    TR: TailwindTR,
    TH: TailwindTH,
    TD: TailwindTD,
    TableGenerator: TailwindTableGenerator,
    Pagination: TailwindPagination,
    Calendar: TailwindCalendar,
    DateTimeField: TailwindDateTimeField,
    Camera: TailwindCamera,
}

export const TailwindUIAction: UIActionSpec = {
    toastAction: tailwindToastAction
}

export const TailwindUIImplementation: UIAdapterData = {
    component: TailwindUIComponent,
    action: TailwindUIAction,
    customComponent: {},
    customAction: {}
}
