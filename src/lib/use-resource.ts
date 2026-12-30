import { useEffect, useRef, useState } from "react";

/**
 * Minimal promise cache + React hook. Replaces TanStack Query for this app,
 * where every resource is immutable (Unsplash photos), so results are cached
 * for the session and identical requests are deduplicated.
 */

const cache = new Map<string, Promise<unknown>>();

export function getResource<T>(
	key: string,
	load: () => Promise<T>,
): Promise<T> {
	let entry = cache.get(key);
	if (!entry) {
		entry = load();
		// Never cache failures — the next access retries.
		entry.catch(() => cache.delete(key));
		cache.set(key, entry);
	}
	return entry as Promise<T>;
}

export function useResource<T>(key: string, load: () => Promise<T>) {
	const [settled, setSettled] = useState<
		{ status: "fulfilled"; value: T } | { status: "rejected" } | null
	>(null);

	const loadRef = useRef(load);
	loadRef.current = load;

	useEffect(() => {
		let active = true;
		setSettled(null);
		getResource(key, () => loadRef.current()).then(
			(value) => active && setSettled({ status: "fulfilled", value }),
			() => active && setSettled({ status: "rejected" }),
		);
		return () => {
			active = false;
		};
	}, [key]);

	return {
		data: settled?.status === "fulfilled" ? settled.value : undefined,
		isLoading: settled === null,
	};
}
