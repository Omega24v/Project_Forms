import { NavLink } from "react-router"

export const Navigation = () => {

	return (
		<nav>
			<NavLink to="/" end>Главная</NavLink>
			<NavLink to="/me">Профиль</NavLink>
		</nav>
	)
}
