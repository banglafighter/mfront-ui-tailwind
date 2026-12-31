import { cva } from "class-variance-authority"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export { cva as makeClassVariance }

export function mergeWind(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs))
}
