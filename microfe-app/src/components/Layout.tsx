import { createTheme } from "@mui/material/styles";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { AppProvider, type Navigation } from "@toolpad/core/AppProvider";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { DemoProvider, useDemoRouter } from "@toolpad/core/internal";
import { PageContainer } from "@toolpad/core/PageContainer";
import { Outlet } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const NAVIGATION: Navigation = [
	{
		kind: "header",
		title: "App 1",
	},
	{
		segment: "app1/screen1",
		title: "App 1 Screen 1",
		icon: <DashboardIcon />,
	},
	{
		kind: "header",
		title: "App 2",
	},
	{
		segment: "app2/screen1",
		title: "App 2 Screen 1",
		icon: <DashboardIcon />,
	},
];

const theme = createTheme({
	cssVariables: {
		colorSchemeSelector: "data-toolpad-color-scheme",
	},
	colorSchemes: { light: true, dark: true },
	breakpoints: {
		values: {
			xs: 0,
			sm: 600,
			md: 600,
			lg: 1200,
			xl: 1536,
		},
	},
});

export default function AppLayout() {
	const { isAuthenticated, loginWithRedirect, logout, user } = useAuth0();

	return (
		// Remove this provider when copying and pasting into your project.
		<DemoProvider window={window}>
			{/* preview-start */}
			<AppProvider
				session={
					isAuthenticated
						? {
								user: {
									id: user?.email || "guest",
									name: user?.name || "Guest",
									image:
										user?.picture ||
										"https://via.placeholder.com/150",
									email: user?.email,
								},
							}
						: null
				}
				authentication={{
					signIn: loginWithRedirect,
					signOut: () =>
						logout({
							logoutParams: { returnTo: window.location.origin },
						}),
				}}
				navigation={NAVIGATION}
				theme={theme}
				window={window}
			>
				<DashboardLayout>
					<PageContainer>
						<Outlet />
					</PageContainer>
				</DashboardLayout>
			</AppProvider>
		</DemoProvider>
	);
}
