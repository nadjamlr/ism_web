import { StaticImageData } from "next/image"

export type ButtonProps = {
    text?: string
    icon?: string | StaticImageData
    className?: string
    onClick?: () => void
    externalLink?: string;
    page?: string;
    color?: "bright" | "dark" | "red"
    disabled?: boolean
    size?: "sm" | "md" | "lg"
    type?: "button" | "submit" | "reset"
}