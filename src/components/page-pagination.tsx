import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
	Pagination,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationList,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";

interface PagePaginationProps {
	page: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

export default function PagePagination({
	page,
	totalPages,
	onPageChange,
}: PagePaginationProps) {
	return (
		<Pagination
			aria-label="Pagination"
			page={page}
			pageCount={totalPages}
			onPageChange={(next) => onPageChange(next)}
		>
			<PaginationList>
				{({ items }) => (
					<>
						<PaginationItem>
							<PaginationPrevious aria-label="Previous page">
								<HugeiconsIcon
									icon={ArrowLeft01Icon}
									size={16}
								/>
							</PaginationPrevious>
						</PaginationItem>
						{items.map((item) => (
							<PaginationItem key={item}>
								{typeof item === "number" ? (
									<PaginationLink page={item} />
								) : (
									<PaginationEllipsis />
								)}
							</PaginationItem>
						))}
						<PaginationItem>
							<PaginationNext aria-label="Next page">
								<HugeiconsIcon
									icon={ArrowRight01Icon}
									size={16}
								/>
							</PaginationNext>
						</PaginationItem>
					</>
				)}
			</PaginationList>
		</Pagination>
	);
}
