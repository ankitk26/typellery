import { Link } from "@tanstack/react-router";
import { useState } from "react";

interface IProps {
	image: Image;
	index?: number;
}

/**
 * Small (400w) and regular (1080w) Unsplash variants share the same URL, so a
 * 600w step is derived for crisp mid-size columns without over-downloading.
 */
function src600(url: string) {
	return url.replace(/(?<=[?&])w=400(?=&|$)/, "w=600");
}

export default function ImageItem({ image, index = 0 }: IProps) {
	const [loaded, setLoaded] = useState(false);
	const ratio =
		image.width && image.height
			? `${image.width} / ${image.height}`
			: "4 / 3";

	return (
		<Link
			to="/images/$id"
			params={{ id: image.id }}
			className="reveal group block"
			style={{ animationDelay: `${(index % 10) * 0.05}s` }}
		>
			<figure className="border-2 border-ink bg-paper shadow-hard transition-all duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-hard-lg">
				<div
					className="relative overflow-hidden"
					style={{ aspectRatio: ratio }}
				>
					<img
						src={image.urls.small}
						srcSet={`${image.urls.small} 400w, ${src600(image.urls.small)} 600w, ${image.urls.regular} 1080w`}
						sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
						alt={image.description || `Photo by ${image.user.name}`}
						loading={index < 4 ? "eager" : "lazy"}
						decoding="async"
						className="block size-full object-cover transition-opacity duration-300"
						onLoad={() => setLoaded(true)}
						style={{ opacity: loaded ? 1 : 0 }}
					/>
					<span className="absolute top-0 left-0 bg-ink px-1.5 py-0.5 text-[10px] font-black tracking-[0.2em] text-cream">
						N°{String(index + 1).padStart(2, "0")}
					</span>
				</div>
				<figcaption className="flex items-center justify-between gap-2 border-t-2 border-ink px-3 py-2">
					<span className="truncate text-xs font-bold tracking-[0.15em] text-ink uppercase">
						{image.user.name}
					</span>
					<span
						aria-hidden="true"
						className="size-2 shrink-0 bg-vermilion transition-colors group-hover:bg-cobalt"
					/>
				</figcaption>
			</figure>
		</Link>
	);
}
