import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

const inputVariants = tv({
    base: 'w-full bg-blue-200 py-2 mt-1.5 rounded text-gray-800 placeholder:text-blue-950/70 px-2',
    variants: {

    }, defaultVariants: {

    }
});

interface inputTextProps extends VariantProps<typeof inputVariants>,
    Omit<React.ComponentProps<'input'>, 'color' | 'size'> {
        as: 'input'
    }

export default function InputText({
    as='input',
    ...props
}: inputTextProps) {
    return React.createElement(as, {
        className: inputVariants(),
        ...props
    })
}