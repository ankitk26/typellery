import { createRootRoute, Outlet } from "@tanstack/react-router";
import Header from "@/components/header";

export const rootRoute = createRootRoute({
	component: RootLayout,
});

function RootLayout() {
	return (
		<div className="flex h-screen flex-col">
			<Header />
			<div className="mx-auto min-h-0 w-full max-w-[1440px] flex-1 overflow-y-auto px-4 py-6 pb-20 md:px-8 md:py-8 md:pb-24 lg:px-12">
				<Outlet />
			</div>
		</div>
	);
}
