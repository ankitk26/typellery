const BASE_URL = "https://api.unsplash.com";

const config = {
	headers: {
		Authorization: `Client-ID ${import.meta.env.VITE_ACCESS_KEY}`,
	},
};

const ITEMS_PER_PAGE = 20;

export type SearchResult = {
	results: Images;
	total_pages: number;
};

async function request<T>(url: string): Promise<T> {
	const res = await fetch(url, config);
	if (!res.ok) {
		throw new Error(`Unsplash API error: ${res.status} ${res.statusText}`);
	}
	return (await res.json()) as T;
}

export async function fetchPhotos(page: number): Promise<SearchResult> {
	const data = await request<Images>(
		`${BASE_URL}/photos?per_page=${ITEMS_PER_PAGE}&page=${page}`,
	);
	const hasNextPage = data.length === ITEMS_PER_PAGE;
	return { results: data, total_pages: hasNextPage ? page + 1 : page };
}

export async function fetchSearch(
	query: string,
	page: number,
): Promise<SearchResult> {
	return request<SearchResult>(
		`${BASE_URL}/search/photos?query=${query}&per_page=${ITEMS_PER_PAGE}&page=${page}`,
	);
}

export async function fetchPhotoById(id: string): Promise<Image> {
	return request<Image>(`${BASE_URL}/photos/${id}`);
}
