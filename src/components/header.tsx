import type { ComponentProps } from "react";
import type React from "react";
import { tv, type VariantProps } from "tailwind-variants"

const headerVariants = tv({
    base: 'text-blue-50 flex justify-between w-full mx-auto max-w-full font-bold text-[16px] py-5 px-5 bg-black/20 backdrop-blur-xl font-jakarta',

});


interface headerVariantsProps extends VariantProps<typeof headerVariants>,
    Omit<ComponentProps<'header'>, 'size' | 'color'>
{
    children: React.ReactNode,
}


export default function Header({
    children,
    ...props
}: headerVariantsProps) {
    return (
        <header className={headerVariants()}>
            {children}
        </header>
    )
}