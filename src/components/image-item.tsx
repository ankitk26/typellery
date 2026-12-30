import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
			className="group block"
		>
			<div
				className="relative overflow-hidden rounded-xl border border-border/50 bg-muted shadow-sm transition-all duration-300 hover:border-border hover:shadow-xl"
				style={{
					aspectRatio: ratio,
					animationDelay: `${(index % 7) * 0.06}s`,
				}}
			>
				<img
					src={image.urls.small}
					srcSet={`${image.urls.small} 400w, ${src600(image.urls.small)} 600w, ${image.urls.regular} 1080w`}
					sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
					alt={image.description || `Photo by ${image.user.name}`}
					loading={index < 4 ? "eager" : "lazy"}
					decoding="async"
					className="block h-full w-full object-cover transition-opacity duration-300"
					onLoad={() => setLoaded(true)}
					style={{ opacity: loaded ? 1 : 0 }}
				/>
				<div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent px-3 pt-10 pb-2.5">
					<div className="flex items-center gap-2">
						<Avatar className="h-6 w-6">
							<AvatarImage src={image.user.profile_image.large} />
							<AvatarFallback className="text-[10px] font-medium">
								{image.user.name[0]}
							</AvatarFallback>
						</Avatar>
						<span className="truncate text-xs font-medium text-white/90">
							{image.user.name}
						</span>
					</div>
				</div>
			</div>
		</Link>
	);
}
