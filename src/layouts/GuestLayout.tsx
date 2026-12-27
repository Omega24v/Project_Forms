import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../app/redux";

export const GuestLayout = () => {
	const user = useAppSelector((state) => state.auth.user);

	if (user) {
		return (
			<Navigate
				to="/"
				replace
				state={{
					message: "Вы уже вошли в систему",
				}}
			/>
		);
	}

	return <Outlet />;
};
