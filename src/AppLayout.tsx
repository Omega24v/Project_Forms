import { Outlet } from "react-router"
import { Navigation } from "./components"

export const AppLayout = () => {
	return (
		<>
			<Navigation />
			<Outlet />
		</>
	)
}
