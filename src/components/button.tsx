import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";

const buttonVariants = tv({
    base: 'font-jakarta mt-5 font-medium text-[16px] py-3 w-full border cursor-pointer rounded-2xl',
    variants: {
        color: {
            primary: 'text-blue-950 border-blue-200 bg-blue-100 hover:bg-blue-200 transition',
            secondary: 'text-gray-200 border-gray-200 bg-transparent hover:bg-gray-200 hover:text-blue-950 transition'

        }
    }, defaultVariants: {
        color: 'primary'
    }
});


interface ButtonProps extends VariantProps<typeof buttonVariants>,
    Omit<React.ComponentProps<'button'>, 'color' | 'size'> {
        children: React.ReactNode
    }

export default function Button({
    children,
    color,
    ...props
}: ButtonProps){
    return (
        <button className={buttonVariants({color})} {...props}>
            {children}
        </button>
    );
}