import type React from "react";
import { Link, type LinkProps } from "react-router";
import { tv, type VariantProps } from "tailwind-variants";

const linkVariants = tv({
    base: 'text-[14px] font-medium px-6 py-3 rounded-4xl  transition-colors', 
    variants: {
        color: {
            primary: 'border-blue-50 border hover:bg-blue-50 hover:text-blue-950',
            secondary: '',
        }
    }, defaultVariants: {
        color: 'primary'
    }
});

interface linkVariantsProps extends
    VariantProps<typeof linkVariants>,
    Omit<LinkProps, 'color'> {
        children: React.ReactNode,
        name?: string
    }

export default function ButtonNav({
    color,
    to,
    name,
    children,
    ...props
}: linkVariantsProps) {

    return (
        <Link 
            className={linkVariants({color})} 
            to={{
                pathname: name
            }} 
            {...props}
        >
            {children}
        </Link>
    )
}