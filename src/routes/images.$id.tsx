import { ArrowLeft01Icon, Download01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useParams } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { fetchPhotoById } from "@/lib/api";
import { useResource } from "@/lib/use-resource";

function Panel({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="border-2 border-ink bg-paper shadow-hard-sm">
			<h2 className="border-b-2 border-ink bg-ink px-3 py-1.5 text-[10px] font-black tracking-[0.3em] text-cream uppercase">
				{title}
			</h2>
			<div className="p-4">{children}</div>
		</section>
	);
}

function Loader() {
	return (
		<div
			role="status"
			aria-label="Loading"
			className="flex min-h-[50vh] items-center justify-center gap-2.5"
		>
			{["bg-vermilion", "bg-mustard", "bg-cobalt"].map((color, i) => (
				<span
					key={color}
					className={`loader-square size-3.5 ${color}`}
					style={{ animationDelay: `${i * 0.15}s` }}
				/>
			))}
		</div>
	);
}

export default function ImageDetails() {
	const { id } = useParams({ from: "/images/$id" });
	const { data: current, isLoading } = useResource(`photo:${id}`, () =>
		fetchPhotoById(id),
	);

	if (isLoading) {
		return <Loader />;
	}

	if (!current) {
		return (
			<div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-center">
				<p className="font-heading text-2xl font-black tracking-[0.15em] text-ink uppercase">
					Plate not found
				</p>
				<p className="text-sm font-medium text-ink/60">
					This image may have been removed.
				</p>
			</div>
		);
	}

	const stats: Array<{
		label: string;
		color: string;
		value?: number;
	}> = [
		{ label: "Likes", color: "bg-vermilion", value: current.likes },
		{ label: "Views", color: "bg-cobalt", value: current.views },
		{ label: "Downloads", color: "bg-mustard", value: current.downloads },
	];

	return (
		<div className="reveal">
			<button
				type="button"
				onClick={() => window.history.back()}
				className="mb-6 inline-flex items-center gap-2 border-2 border-ink bg-cream px-3 py-1.5 text-xs font-black tracking-[0.2em] text-ink uppercase shadow-hard-sm transition-all hover:-translate-x-1 hover:bg-ink hover:text-cream"
			>
				<HugeiconsIcon icon={ArrowLeft01Icon} size={14} />
				Back to index
			</button>

			<div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
				<figure className="relative border-2 border-ink bg-paper p-3 shadow-hard">
					<span
						aria-hidden="true"
						className="absolute -top-[2px] -left-[2px] size-3.5 border-t-[3px] border-l-[3px] border-vermilion"
					/>
					<span
						aria-hidden="true"
						className="absolute -top-[2px] -right-[2px] size-3.5 border-t-[3px] border-r-[3px] border-vermilion"
					/>
					<span
						aria-hidden="true"
						className="absolute -bottom-[2px] -left-[2px] size-3.5 border-b-[3px] border-l-[3px] border-vermilion"
					/>
					<span
						aria-hidden="true"
						className="absolute -right-[2px] -bottom-[2px] size-3.5 border-r-[3px] border-b-[3px] border-vermilion"
					/>
					<img
						src={current.urls.regular}
						alt={current.description || current.id}
						className="mx-auto max-h-[68vh] w-full object-contain"
					/>
				</figure>

				<aside className="flex flex-col gap-5">
					<Panel title="Artist">
						<a
							href={current.user.links.html}
							target="_blank"
							rel="noreferrer"
							className="group flex items-center gap-3.5"
						>
							<span className="flex size-12 shrink-0 items-center justify-center border-2 border-ink bg-mustard font-heading text-lg font-black text-ink transition-transform group-hover:-translate-y-0.5">
								{current.user.name?.[0] ?? "?"}
							</span>
							<span className="min-w-0">
								<span className="block truncate text-sm font-bold text-ink">
									{current.user.name}
								</span>
								<span className="block text-xs font-medium text-ink/60">
									@{current.user.username}
								</span>
							</span>
						</a>
					</Panel>

					<Panel title="Data">
						<div className="flex flex-col">
							{stats.map((stat) => (
								<div
									key={stat.label}
									className="flex items-center justify-between border-b border-ink/10 py-2 last:border-b-0"
								>
									<span className="flex items-center gap-2 text-[10px] font-black tracking-[0.25em] text-ink/55 uppercase">
										<span
											aria-hidden="true"
											className={`size-2.5 ${stat.color}`}
										/>
										{stat.label}
									</span>
									<span className="text-sm font-bold text-ink tabular-nums">
										{stat.value?.toLocaleString() ?? "—"}
									</span>
								</div>
							))}
						</div>
						<a
							href={current.links.download}
							target="_blank"
							rel="noreferrer"
							className="mt-4 flex items-center justify-center gap-2 border-2 border-ink bg-cobalt px-3 py-2 text-xs font-black tracking-[0.2em] text-cream uppercase transition-all hover:-translate-y-0.5 hover:shadow-hard-sm"
						>
							<HugeiconsIcon icon={Download01Icon} size={14} />
							Download
						</a>
					</Panel>

					{current.description && (
						<Panel title="Notes">
							<p className="text-sm leading-relaxed text-ink/80">
								{current.description}
							</p>
						</Panel>
					)}
				</aside>
			</div>
		</div>
	);
}
