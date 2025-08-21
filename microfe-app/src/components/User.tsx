import { useAuth0 } from "@auth0/auth0-react";
import React from "react";

const User = () => {
	const { user, isAuthenticated, loginWithRedirect, logout } = useAuth0();
	return isAuthenticated ? (
		<div>
			<h2>Welcome</h2>
			<pre>{user?.email}</pre>
			<button onClick={() => logout()}>Log Out</button>
		</div>
	) : (
		<button onClick={() => loginWithRedirect()}>Log In</button>
	);
};

export default User;
