import { RouteObject } from "react-router-dom";
import Screen1 from "./components/Screen1";

const routes: RouteObject[] = [
	{
		path: "/app1/screen1",
		element: <Screen1 />,
	},
];

export default routes;
