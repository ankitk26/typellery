import { useNavigate, useSearch } from "@tanstack/react-router";
import ImagesGrid from "@/components/images-grid";
import PagePagination from "@/components/page-pagination";
import { fetchPhotos, fetchSearch } from "@/lib/api";
import { useResource } from "@/lib/use-resource";

export default function Main() {
	const { search, page } = useSearch({ from: "/" });
	const navigate = useNavigate({ from: "/" });

	const { data, isLoading } = useResource(
		`${search ? `s:${search}` : "p"}:${page}`,
		() => (search ? fetchSearch(search, page) : fetchPhotos(page)),
	);

	const images = data?.results ?? [];
	const totalPages =
		images.length === 0 && !isLoading ? page - 1 : (data?.total_pages ?? 0);

	const setCurrentPage = (p: number | ((prev: number) => number)) => {
		const newPage = typeof p === "function" ? p(page) : p;
		void navigate({
			search: (prev: { search: string; page: number }) => ({
				...prev,
				page: newPage,
			}),
		});
	};

	return (
		<div>
			<div className="mb-8 flex items-end justify-between gap-4 border-b-2 border-ink pb-3">
				<h1 className="font-heading text-xl font-black tracking-[0.2em] text-ink uppercase md:text-2xl">
					{search ? (
						<>
							Results for{" "}
							<span className="text-vermilion">“{search}”</span>
						</>
					) : (
						"The Index"
					)}
				</h1>
				{!isLoading && images.length > 0 && (
					<span className="pb-0.5 text-xs font-bold tracking-[0.2em] text-ink/50 uppercase">
						{images.length} plates
					</span>
				)}
			</div>

			{isLoading ? (
				<div
					role="status"
					aria-label="Loading"
					className="flex min-h-[50vh] items-center justify-center gap-2.5"
				>
					{["bg-vermilion", "bg-mustard", "bg-cobalt"].map(
						(color, i) => (
							<span
								key={color}
								className={`loader-square size-3.5 ${color}`}
								style={{ animationDelay: `${i * 0.15}s` }}
							/>
						),
					)}
				</div>
			) : images.length === 0 ? (
				<div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
					<span
						aria-hidden="true"
						className="relative flex size-16 items-center justify-center overflow-hidden rounded-full border-2 border-ink"
					>
						<span className="h-0.5 w-[130%] -rotate-45 bg-ink" />
					</span>
					<p className="font-heading text-2xl font-black tracking-[0.15em] text-ink uppercase">
						No plates found
					</p>
					<p className="text-sm font-medium text-ink/60">
						Try a different search term
					</p>
				</div>
			) : (
				<>
					<ImagesGrid images={images} />
					{totalPages > 1 && (
						<div className="mt-12 flex justify-center">
							<PagePagination
								currentPage={page}
								totalPages={totalPages}
								setCurrentPage={setCurrentPage}
							/>
						</div>
					)}
				</>
			)}
		</div>
	);
}
