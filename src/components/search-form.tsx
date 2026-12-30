import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export default function SearchForm() {
	const navigate = useNavigate();
	const [value, setValue] = useState("");

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		void navigate({ to: "/", search: { search: value, page: 1 } });
	};

	return (
		<form onSubmit={handleSubmit} className="relative w-44 md:w-80">
			<HugeiconsIcon
				icon={Search01Icon}
				size={16}
				className="pointer-events-none absolute bottom-2 left-0 text-ink"
			/>
			<input
				value={value}
				onChange={(e) => setValue(e.target.value)}
				placeholder="Search the archive"
				aria-label="Search images"
				className="w-full border-b-2 border-ink bg-transparent pb-1.5 pl-6 text-sm leading-5 font-bold tracking-[0.15em] text-ink uppercase transition-colors outline-none placeholder:font-medium placeholder:text-ink/35 focus:border-vermilion"
			/>
		</form>
	);
}
