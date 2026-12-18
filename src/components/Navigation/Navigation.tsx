import { NavLink, useNavigate } from "react-router";
import { loggedOut } from "../../features/auth/authSlice";
import { useAppDispatch } from "../../hooks/redux";

export const Navigation = () => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const handleLogout = () => {
		dispatch(loggedOut());
		navigate("/login");
	};

	return (
		<nav>
			<NavLink to="/" end>
				Главная
			</NavLink>
			<details>
				<summary>Профиль</summary>
				<div>
					<NavLink to="/me">Профиль</NavLink>
					<button type="button" onClick={handleLogout}>Выход</button>
				</div>
			</details>
		</nav>
	);
};
