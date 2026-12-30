import {
	Pagination as PaginationPrimitive,
	PaginationEllipsis as EllipsisPrimitive,
	PaginationItem as ItemPrimitive,
	PaginationLink as LinkPrimitive,
	PaginationList as ListPrimitive,
	PaginationNext as NextPrimitive,
	PaginationPrevious as PreviousPrimitive,
} from "@ui-sdk/react/pagination";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const stepClass = cn(
	"flex size-9 items-center justify-center text-ink transition-colors",
	"hover:bg-ink hover:text-cream",
	"aria-disabled:pointer-events-none aria-disabled:opacity-25",
);

function PaginationList({
	className,
	...props
}: ComponentProps<typeof ListPrimitive>) {
	return (
		<ListPrimitive
			className={cn(
				"flex divide-x-2 divide-ink border-2 border-ink bg-cream shadow-hard-sm",
				className,
			)}
			{...props}
		/>
	);
}

function PaginationLink({
	className,
	...props
}: ComponentProps<typeof LinkPrimitive>) {
	return (
		<LinkPrimitive
			className={cn(
				"flex size-9 items-center justify-center text-xs font-bold transition-colors hover:bg-mustard data-current:bg-ink data-current:text-cream",
				className,
			)}
			{...props}
		/>
	);
}

function PaginationPrevious({
	className,
	...props
}: ComponentProps<typeof PreviousPrimitive>) {
	return (
		<PreviousPrimitive className={cn(stepClass, className)} {...props} />
	);
}

function PaginationNext({
	className,
	...props
}: ComponentProps<typeof NextPrimitive>) {
	return <NextPrimitive className={cn(stepClass, className)} {...props} />;
}

function PaginationEllipsis({
	className,
	...props
}: ComponentProps<typeof EllipsisPrimitive>) {
	return (
		<EllipsisPrimitive
			className={cn(
				"flex size-9 items-center justify-center text-ink/40",
				className,
			)}
			{...props}
		/>
	);
}

export {
	PaginationPrimitive as Pagination,
	ItemPrimitive as PaginationItem,
	PaginationList,
	PaginationLink,
	PaginationPrevious,
	PaginationNext,
	PaginationEllipsis,
};
