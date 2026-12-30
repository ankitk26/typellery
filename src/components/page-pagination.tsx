import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface PagePaginationProps {
	currentPage: number;
	totalPages: number;
	setCurrentPage: (page: number | ((prev: number) => number)) => void;
}

const cell =
	"flex size-9 items-center justify-center text-xs font-bold transition-colors";

export default function PagePagination({
	currentPage,
	totalPages,
	setCurrentPage,
}: PagePaginationProps) {
	const buildPages = (): (number | string)[] => {
		if (totalPages <= 10) {
			return Array.from({ length: totalPages }, (_, i) => i + 1);
		}

		const windowStart = Math.max(2, currentPage - 4);
		const windowEnd = Math.min(totalPages - 1, windowStart + 9);

		const pages: (number | string)[] = [1];

		if (windowStart > 2) {
			pages.push("...");
		}

		for (let i = windowStart; i <= windowEnd; i++) {
			pages.push(i);
		}

		if (windowEnd < totalPages - 1) {
			pages.push("...");
		}

		pages.push(totalPages);

		return pages;
	};

	const pages = buildPages();

	return (
		<nav
			aria-label="Pagination"
			className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-cream shadow-hard-sm"
		>
			<button
				type="button"
				aria-label="Previous page"
				className={`${cell} text-ink hover:bg-ink hover:text-cream disabled:pointer-events-none disabled:opacity-25`}
				onClick={() =>
					setCurrentPage((p: number) => Math.max(1, p - 1))
				}
				disabled={currentPage === 1}
			>
				<HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
			</button>

			{pages.map((page, i) => {
				if (page === "...") {
					return (
						<span
							key={`ellipsis_${i}`}
							className={`${cell} text-ink/40`}
						>
							…
						</span>
					);
				}

				const isCurrent = currentPage === page;
				return (
					<button
						key={`pagination_page_${page}`}
						type="button"
						aria-current={isCurrent ? "page" : undefined}
						className={`${cell} ${isCurrent ? "bg-ink text-cream" : "text-ink hover:bg-mustard"}`}
						onClick={() => setCurrentPage(page as number)}
					>
						{page}
					</button>
				);
			})}

			<button
				type="button"
				aria-label="Next page"
				className={`${cell} text-ink hover:bg-ink hover:text-cream disabled:pointer-events-none disabled:opacity-25`}
				onClick={() =>
					setCurrentPage((p: number) => Math.min(totalPages, p + 1))
				}
				disabled={currentPage === totalPages}
			>
				<HugeiconsIcon icon={ArrowRight01Icon} size={16} />
			</button>
		</nav>
	);
}
