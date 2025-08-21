// HostApp.tsx
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense } from "react";
import React from "react";
import ReactDOM from "react-dom/client";
import Layout from "./components/Layout";
import MenuPage from "./components/MenuPage";
import { Auth0Provider } from "@auth0/auth0-react";

// Dynamically import route manifests
const remoteRoutes = [import("remoteApp1/routes"), import("remoteApp2/routes")];

export default function App() {
	const [routes, setRoutes] = React.useState<any[]>([]);

	React.useEffect(() => {
		Promise.all(remoteRoutes).then((modules) => {
			const allRoutes = modules.flatMap((m) => m.default || []);
			setRoutes(allRoutes);
		});
	}, []);

	return (
		<Auth0Provider
			domain="dev-0qj2ngvz5m1oq5rq.us.auth0.com"
			clientId="qRXneVE3O0FDGRyurO6uEsXfwXIUR9aE"
			authorizationParams={{
				redirect_uri: window.location.origin,
			}}
			cacheLocation="localstorage"
		>
			<BrowserRouter>
				<Suspense fallback={<div>Loading...</div>}>
					<Routes>
						{/* Host layout wraps all pages */}
						<Route path="/" element={<Layout />}>
							{/* Host own page */}
							<Route path="menu" element={<MenuPage />} />
							{routes.map((route, idx) => (
								<Route
									key={idx}
									path={route.path}
									element={route.element}
								/>
							))}
						</Route>
					</Routes>
				</Suspense>
			</BrowserRouter>
		</Auth0Provider>
	);
}

const root = ReactDOM.createRoot(document.getElementById("app") as HTMLElement);

root.render(<App />);
