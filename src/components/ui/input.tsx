import {
	Input as InputPrimitive,
	InputGroup as InputGroupPrimitive,
} from "@ui-sdk/react/input";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

function Input({ className, ...props }: ComponentProps<typeof InputPrimitive>) {
	return (
		<InputPrimitive
			className={cn(
				"w-full bg-transparent text-sm leading-5 font-bold tracking-[0.15em] text-ink uppercase outline-none placeholder:font-medium placeholder:text-ink/35",
				className,
			)}
			{...props}
		/>
	);
}

export { Input, InputGroupPrimitive };
