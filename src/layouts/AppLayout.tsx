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
		<div className="min-h-screen bg-[#f0ebf8] text-[#202124]">
			<Navigation />
			<main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
				<Outlet />
			</main>
		</div>
	);
};
