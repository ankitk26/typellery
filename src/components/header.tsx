import { Link } from "@tanstack/react-router";
import SearchForm from "@/components/search-form";

export default function Header() {
	return (
		<header className="sticky top-0 z-50 border-b-2 border-ink bg-cream">
			<div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 md:px-8 lg:px-12">
				<Link
					to="/"
					search={{ search: "", page: 1 }}
					className="font-heading text-lg font-black tracking-[0.25em] text-ink uppercase md:text-xl"
				>
					Typellery
				</Link>
				<SearchForm />
			</div>
		</header>
	);
}
