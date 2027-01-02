import type {CalendarMonthYearSelection, FieldValueType, PopoverPosition, WebDateTimeFieldProps} from "mfront-ui"
import { format, isValid, parseISO } from "date-fns"
import {TailwindPopover} from "./tailwind-popover.tsx"
import {Button, setInputElementVirtualRef, UICommonUtil, useFieldHelper, useUIUtil} from "mfront-ui"
import {CalendarIcon} from "lucide-react"
import {useState} from "mfront-runtime"
import {TailwindInputFrame} from "./tailwind-input-frame.tsx"
import { type ChangeEvent, useEffect, useRef } from "mfront-runtime"
import {TailwindCalendar} from "./tailwind-calendar.tsx"
import {type DateRange} from "react-day-picker"
import DateTimeFormatter from "../common/date-time-formatter.tsx"

export function TailwindDateTimeField(
    {
        name,
        className,
        label,
        labelNext,
        required,
        errorText,
        hintsText,
        isError,
        id,
        engine,
        defaultValue,
        placeholder,
        onChange,
        monthYearSelection,
        valueFormat: customFormat,
        displayFormat = "dd/MM/yyyy",
        position = "center",
        dateInputType = "single",
        showTimePicker = false,
        ...props
    }: WebDateTimeFieldProps) {
    const {isNativeMobile, isNativeTablet} = useUIUtil()
    const useNativePicker = isNativeMobile() || isNativeTablet()
    const withTime = showTimePicker && dateInputType === "single"
    const valueFormat = customFormat ?? (withTime && useNativePicker ? "dd/MM/yyyy HH:mm" : "dd/MM/yyyy")
    const {fieldRef, handleChange} = useFieldHelper<HTMLInputElement>({name, defaultValue, engine, onChange})
    const {gridItemProps} = UICommonUtil.extractGridItemProps(props as Record<string, any>)
    const [inputValue, setInputValue] = useState<FieldValueType>(defaultValue)

    useEffect(() => {
        setInputValue(defaultValue)
    }, [defaultValue])

    setInputElementVirtualRef(fieldRef, {
        setValue: (value: string) => (setInputValue(value))
    })

    const updateValue = (value: string) => {
        setInputValue(value)
        const target = {name, value} as HTMLInputElement
        handleChange({target, currentTarget: target} as ChangeEvent<HTMLInputElement>)
    }

    const handleInputChange = (selected: Date | DateRange | undefined) => {
        if (selected instanceof Date) {
            updateValue(DateTimeFormatter.getFormattedDate(valueFormat, selected))
        }
    }

    const getCalenderView = (labelId: string) => {
        if (useNativePicker) {
            const range = dateInputType === "range"
            const values = String(inputValue ?? "").split(" - ")
            const nativeValue = (value: string) => {
                if (!value) {
                    return ""
                }
                let date = DateTimeFormatter.getDateFromSting(value, valueFormat)
                if (!isValid(date) && withTime && !customFormat) {
                    date = DateTimeFormatter.getDateFromSting(value, "dd/MM/yyyy")
                }
                return isValid(date) ? format(date, withTime ? "yyyy-MM-dd'T'HH:mm" : "yyyy-MM-dd") : ""
            }
            const picker = (index: number) => (
                <input
                    id={index === 0 ? labelId : labelId + "-end"}
                    type={withTime ? "datetime-local" : "date"}
                    aria-label={range ? (index === 0 ? "Start date" : "End date") : props["aria-label"]}
                    className={props.inputClassName ?? "w-full min-w-0 rounded-md border bg-background px-3 py-2"}
                    disabled={props.disabled}
                    readOnly={props.readOnly}
                    required={required}
                    min={index === 1 ? nativeValue(values[0]) || props.min : props.min}
                    max={props.max}
                    value={nativeValue(values[index] ?? "")}
                    onChange={event => {
                        const date = parseISO(event.target.value)
                        values[index] = isValid(date) ? format(date, valueFormat) : ""
                        updateValue(range && values.some(Boolean) ? values.join(" - ") : values[0] || "")
                    }}
                />
            )
            return range ? <div className="flex gap-2">{picker(0)}{picker(1)}</div> : picker(0)
        }

        if (dateInputType === "range") {
            return (
                <CalendarRangeInput
                    labelId={labelId}
                    position={position}
                    placeholder={placeholder}
                    monthYearSelection={monthYearSelection}
                    displayFormat={displayFormat}
                    handleChange={handleInputChange}
                    defaultValue={inputValue}
                    valueFormat={valueFormat}
                />
            )
        }
        return (
            <CalendarSingleInput
                labelId={labelId}
                position={position}
                placeholder={placeholder}
                monthYearSelection={monthYearSelection}
                displayFormat={displayFormat}
                showTimePicker={showTimePicker}
                handleChange={handleInputChange}
                defaultValue={inputValue}
                valueFormat={valueFormat}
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
            element={(labelId: string) => getCalenderView(labelId)}
        />
    )
}

interface CalendarInput {
    placeholder?: string | undefined
    labelId: string
    position?: PopoverPosition
    monthYearSelection?: CalendarMonthYearSelection
    handleChange?: (selected: Date | DateRange | undefined) => void
    displayFormat?: string
    valueFormat?: string
    defaultValue?: FieldValueType
    showTimePicker?: boolean
}

function CalendarSingleInput({placeholder, labelId, position, monthYearSelection, displayFormat, defaultValue, handleChange, valueFormat, showTimePicker = false, ...props}: CalendarInput) {
    const [date, setDate] = useState<Date>()
    const [month, setMonth] = useState<Date>()

    useEffect(() => {
        if (defaultValue && valueFormat) {
            const selectedDate = DateTimeFormatter.getDateFromSting(defaultValue as string, valueFormat)
            setDate(selectedDate)
            setMonth(selectedDate)
        } else {
            setDate(undefined)
            setMonth(undefined)
        }
    }, [defaultValue])

    return (
        <TailwindPopover
            position={position}
            trigger={
                <Button
                    id={labelId}
                    variant="outline"
                    data-empty={!date}
                    className="justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                >
                    {date ? DateTimeFormatter.getFormattedDate(displayFormat, date) : <span>{placeholder}</span>}
                    <CalendarIcon/>
                </Button>
            }
            body={
                <div className={"w-auto p-0"}>
                    <TailwindCalendar
                        monthYearSelection={monthYearSelection}
                        selectionMode="single"
                        selected={date}
                        month={month}
                        onMonthChange={setMonth}
                        showTimePicker={showTimePicker}
                        onSelect={(selected: any) =>{
                            setDate(selected)
                            if (selected) {
                                setMonth(selected)
                            }
                            if (handleChange) {
                                handleChange(selected)
                            }
                        }}
                    />
                </div>
            }
        />
    )
}

function CalendarRangeInput({placeholder, labelId, position, monthYearSelection, defaultValue, handleChange, ...props}: CalendarInput) {
    const [date, setDate] = useState<DateRange | undefined>()
    return (
        <TailwindPopover
            position={position}
            trigger={
                <Button
                    id={labelId}
                    variant="outline"
                    data-empty={!date}
                    className="justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                >
                    {date?.from ? (
                        date.to ? (
                            <>
                                {format(date.from, "LLL dd, y")} -{" "}
                                {format(date.to, "LLL dd, y")}
                            </>
                        ) : (
                            format(date.from, "LLL dd, y")
                        )
                    ) : (
                        <span>{placeholder}</span>
                    )}
                    <CalendarIcon/>
                </Button>
            }
            body={
                <div className={"w-auto p-0"}>
                    <TailwindCalendar
                        monthYearSelection={monthYearSelection}
                        selectionMode="range"
                        selected={date}
                        numberOfMonths={2}
                        onSelect={(selected: any) =>{
                            setDate(selected)
                            if (handleChange) {
                                handleChange(selected)
                            }
                        }}
                    />
                </div>
            }
        />
    )
}
