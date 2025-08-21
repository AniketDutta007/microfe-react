import { useAuth0 } from "@auth0/auth0-react";
import { Fragment, useState } from "react";

const Screen = () => {
	const { isAuthenticated, getAccessTokenSilently } = useAuth0();
	const [token, setToken] = useState<string | null>(null);

	const fetchAccessToken = async () => {
		if (isAuthenticated) {
			try {
				const accessToken = await getAccessTokenSilently();
				setToken(accessToken);
			} catch (error) {
				console.error("Error fetching access token:", error);
			}
		} else {
			console.warn("User is not authenticated");
		}
	};

	return (
		<div>
			<h1>Screen 1</h1>
			<h2>Remote App 1</h2>
			<p>This is the content of Screen 1.</p>
			{isAuthenticated && (
				<Fragment>
					<h3>Access Token</h3>
					<p>
						<i>{token}</i>
					</p>
					<button onClick={fetchAccessToken}>
						Fetch Access Token
					</button>
				</Fragment>
			)}
		</div>
	);
};
export default Screen;
