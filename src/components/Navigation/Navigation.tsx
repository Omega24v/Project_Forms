import { NavLink, useNavigate } from "react-router";
import { loggedOut } from "../../features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";

export const Navigation = () => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const user = useAppSelector((state) => state.auth.user);
	const initials = `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`;

	const handleLogout = () => {
		dispatch(loggedOut());
		navigate("/login");
	};

	return (
		<header className="border-b border-[#dadce0] bg-white">
			<nav
				aria-label="Основная навигация"
				className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
			>
				<NavLink to="/" end className="flex shrink-0 items-center gap-3">
					<span className="grid size-9 place-items-center rounded-lg bg-[#673ab7] text-white">
						<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
							<path d="M6 3.75h12a1.75 1.75 0 0 1 1.75 1.75v13A1.75 1.75 0 0 1 18 20.25H6a1.75 1.75 0 0 1-1.75-1.75v-13A1.75 1.75 0 0 1 6 3.75Z" stroke="currentColor" strokeWidth="1.5" />
							<path d="M8 8h8M8 12h8M8 16h4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
						</svg>
					</span>
					<span className="text-xl font-normal tracking-tight text-[#5f6368]">Формы</span>
				</NavLink>

				<div className="flex items-center gap-1 sm:gap-3">
					<NavLink
						to="/"
						end
						className={({ isActive }) =>
							`rounded-full px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
								isActive
									? "bg-[#f3edfc] text-[#5e35b1]"
									: "text-[#5f6368] hover:bg-[#f1f3f4]"
							}`
						}
					>
						Мои формы
					</NavLink>
					<NavLink
						to="/forms/new"
						className="inline-flex items-center gap-2 rounded-full bg-[#673ab7] px-3 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#5e35b1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#673ab7] sm:px-4"
					>
						<span aria-hidden="true" className="text-lg leading-none">+</span>
						<span className="hidden sm:inline">Создать форму</span>
						<span className="sm:hidden">Создать</span>
					</NavLink>
					<details className="group relative ml-1">
						<summary
							aria-label="Меню профиля"
							className="grid size-10 cursor-pointer list-none place-items-center rounded-full bg-[#e8def8] text-sm font-semibold text-[#4a306e] transition-colors hover:bg-[#ded0f4] [&::-webkit-details-marker]:hidden"
						>
							{initials || "П"}
						</summary>
						<div className="absolute right-0 top-12 z-20 w-52 rounded-xl border border-[#dadce0] bg-white p-2 shadow-lg">
							<div className="border-b border-[#e8eaed] px-3 py-2">
								<p className="truncate text-sm font-medium text-[#202124]">
									{user?.firstName} {user?.lastName}
								</p>
								<p className="truncate text-xs text-[#5f6368]">{user?.email}</p>
							</div>
							<NavLink
								to="/me"
								className="mt-1 block rounded-lg px-3 py-2 text-sm text-[#3c4043] hover:bg-[#f1f3f4]"
							>
								Профиль
							</NavLink>
							<button
								type="button"
								onClick={handleLogout}
								className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#3c4043] hover:bg-[#f1f3f4]"
							>
								Выйти
							</button>
						</div>
					</details>
				</div>
			</nav>
		</header>
	);
};
