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
		<form
			onSubmit={handleSubmit}
			className="flex w-44 items-center gap-2 border-b-2 border-ink pb-1.5 transition-colors focus-within:border-vermilion md:w-80"
		>
			<HugeiconsIcon
				icon={Search01Icon}
				size={16}
				className="shrink-0 -translate-y-[0.8px] text-ink"
			/>
			<input
				value={value}
				onChange={(e) => setValue(e.target.value)}
				placeholder="Search the archive"
				aria-label="Search images"
				className="w-full bg-transparent text-sm leading-5 font-bold tracking-[0.15em] text-ink uppercase outline-none placeholder:font-medium placeholder:text-ink/35"
			/>
		</form>
	);
}
