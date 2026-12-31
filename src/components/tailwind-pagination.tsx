import {itemPerPageDefaultOptions, type WebPaginationProps} from "mfront-ui"
import {mergeWind} from "../common/tailwind-utils.ts"
import { Fragment, useEffect, useMemo, useState } from "mfront-runtime"
import { type UINode } from "mfront-core"
import {TailwindButtonGroup} from "./tailwind-button-group.tsx"
import {TailwindButton} from "./tailwind-button.tsx"
import {ArrowBigLeft, ArrowBigRight, Ellipsis} from "lucide-react"
import {TailwindSelectField} from "./tailwind-select-field.tsx"

const PAGE_DOTS = "...";

export function TailwindPagination({className, currentPage, totalPage, itemPerPage, previousIcon, nextIcon, onChangeItemPerPage, itemPerPageOptions, onChangePagination, siblingCount = 1, ellipsisIcon, itemPerPageOptionValue = 25, ...props}: WebPaginationProps) {
    const [_currentPage, _setCurrentPage] = useState(currentPage)
    const [_itemPerPage, _setItemPerPage] = useState(itemPerPage)

    useEffect(() => {
        _setCurrentPage(currentPage);
    }, [currentPage]);

    useEffect(() => {
        _setItemPerPage(itemPerPage);
    }, [itemPerPage]);

    const range = (start: number, end: number) => {
        return Array.from(
            {length: end - start + 1},
            (_, index) => start + index
        );
    };

    const paginationItems = useMemo(() => {
        const totalVisiblePages = siblingCount + 5;

        if (totalVisiblePages >= totalPage) {
            return range(1, totalPage);
        }

        const leftSibling = Math.max(currentPage - siblingCount, 1);
        const rightSibling = Math.min(
            currentPage + siblingCount,
            totalPage
        );

        const showLeftDots = leftSibling > 2;
        const showRightDots = rightSibling < totalPage - 2;

        // Left side only
        if (!showLeftDots && showRightDots) {
            const leftRange = range(1, 3 + siblingCount * 2);

            return [...leftRange, PAGE_DOTS, totalPage];
        }

        // Right side only
        if (showLeftDots && !showRightDots) {
            const rightRange = range(
                totalPage - (3 + siblingCount * 2) + 1,
                totalPage
            );

            return [1, PAGE_DOTS, ...rightRange];
        }

        // Both side dots
        if (showLeftDots && showRightDots) {
            const middleRange = range(leftSibling, rightSibling);

            return [
                1,
                PAGE_DOTS,
                ...middleRange,
                PAGE_DOTS,
                totalPage,
            ];
        }
        return [];
    }, [currentPage, siblingCount, totalPage]);

    const renderButton = (label: UINode, page: number, disabled = false, active = false) => {
        return (
            <TailwindButton
                variant={active ? "primary" : "outline"}
                className={mergeWind("h-8", "cursor-pointer")}
                disabled={disabled || active}
                onClick={() => {
                    if (!disabled && !active && onChangePagination) {
                        onChangePagination(page)
                    }
                }}
            >
                {label}
            </TailwindButton>
        );
    };

    if (totalPage <= 1) {
        return null;
    }

    let _nextIcon: UINode = nextIcon
    if (!_nextIcon) {
        _nextIcon = (<ArrowBigLeft/>)
    }

    let _previousIcon: UINode = previousIcon
    if (!_previousIcon) {
        _previousIcon = (<ArrowBigRight/>)
    }

    let _ellipsisIcon: UINode = ellipsisIcon
    if (!_ellipsisIcon) {
        _ellipsisIcon = (<Ellipsis/>)
    }

    return (
        <div className={mergeWind("flex gap-2", className)} {...props}>
            <TailwindSelectField
                defaultValue={itemPerPageOptionValue}
                options={itemPerPageOptions ? itemPerPageOptions : itemPerPageDefaultOptions}
                labelKey={"label"}
                valueKey={"value"}
                name={"itemPerPage"}
                className={"w-18"}
                placeholder={" "}
                showClear={false}
                onChange={(event: any) => {
                    if (onChangeItemPerPage) {
                        onChangeItemPerPage(event.target.value);
                    }
                }}
            />
            <TailwindButtonGroup orientation={"horizontal"} className={"h-8"}>
                {_currentPage > 1 && renderButton(_nextIcon, _currentPage - 1)}
                {paginationItems.map((page: number | string, index: number) =>
                    <Fragment key={index}>
                        {renderButton(
                            page !== PAGE_DOTS ? page : _ellipsisIcon,
                            Number(page),
                            page === PAGE_DOTS,
                            page === currentPage)
                        }
                    </Fragment>
                )}
                {_currentPage < totalPage && renderButton(_previousIcon, _currentPage + 1)}
            </TailwindButtonGroup>
        </div>
    )
}
