import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useNavigate } from "@tanstack/react-router";
import { InputGroup } from "@ui-sdk/react/input";
import { useState } from "react";
import { Input } from "@/components/ui/input";

export default function SearchForm() {
	const navigate = useNavigate();
	const [value, setValue] = useState("");

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		void navigate({ to: "/", search: { search: value, page: 1 } });
	};

	return (
		<form onSubmit={handleSubmit}>
			<InputGroup className="flex w-44 items-center gap-2 border-b-2 border-ink pb-1.5 transition-colors focus-within:border-vermilion md:w-80">
				<HugeiconsIcon
					icon={Search01Icon}
					size={16}
					className="shrink-0 text-ink"
				/>
				<Input
					value={value}
					onValueChange={setValue}
					placeholder="Search the archive"
					aria-label="Search images"
				/>
			</InputGroup>
		</form>
	);
}
