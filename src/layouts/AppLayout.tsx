import { Navigate, Outlet } from "react-router";
import { Navigation } from "../components";
import { useAppSelector } from "../hooks/redux";

export const AppLayout = () => {
	const user = useAppSelector((state) => state.auth.user);

	if (!user) {
		return (
			<Navigate
				to="/login"
				replace
				state={{
					message:
						"Для просмотра информации о пользователе необходимо войти в систему",
				}}
			/>
		);
	}

	return (
		<>
			<Navigation />
			<Outlet />
		</>
	);
};
