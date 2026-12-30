import { Link } from "@tanstack/react-router";
import SearchForm from "@/components/search-form";

function Marquee() {
	return (
		<div
			aria-hidden="true"
			className="overflow-hidden border-t-2 border-ink bg-ink py-1 text-cream"
		>
			<div className="marquee-track flex w-max">
				{[0, 1].map((half) => (
					<span
						key={half}
						className="flex items-center gap-6 pr-6 text-[10px] font-bold tracking-[0.35em] whitespace-nowrap uppercase"
					>
						{Array.from({ length: 6 }, (_, i) => (
							<span key={i} className="flex items-center gap-6">
								<span>Typellery</span>
								<span className="text-vermilion">◆</span>
								<span>Visual index</span>
								<span className="text-mustard">●</span>
								<span>Est. MMXXVI</span>
								<span className="text-cobalt">▲</span>
							</span>
						))}
					</span>
				))}
			</div>
		</div>
	);
}

export default function Header() {
	return (
		<header className="sticky top-0 z-50 border-b-2 border-ink bg-cream">
			<div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 md:px-8 lg:px-12">
				<Link
					to="/"
					search={{ search: "", page: 1 }}
					className="group flex shrink-0 items-center gap-3"
				>
					<span
						aria-hidden="true"
						className="grid size-7 shrink-0 grid-cols-2 gap-[3px] transition-transform duration-300 group-hover:rotate-90"
					>
						<span className="bg-vermilion" />
						<span className="rounded-full bg-cobalt" />
						<span className="bg-mustard [clip-path:polygon(0_0,100%_0,0_100%)]" />
						<span className="bg-ink" />
					</span>
					<span className="font-heading text-lg font-black tracking-[0.25em] text-ink uppercase md:text-xl">
						Typellery
					</span>
				</Link>
				<SearchForm />
			</div>
			<Marquee />
		</header>
	);
}
