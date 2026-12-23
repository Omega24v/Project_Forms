interface Props {
	user?: {
		firstName?: string;
		lastName?: string;
		email?: string;
	};
	isEdit: () => void;
}

export const ProfileView = ({ user, isEdit }: Props) => {
	const initials = `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`;

	return (
		<div>
			<div className="flex flex-wrap items-center justify-between gap-5 border-b border-[#e8eaed] pb-6">
				<div className="flex items-center gap-4">
					<div className="grid size-16 place-items-center rounded-full bg-[#e8def8] text-xl font-semibold text-[#4a306e]">
						{initials || "П"}
					</div>
					<div>
						<h2 className="text-xl font-medium text-[#202124]">
							{user?.firstName} {user?.lastName}
						</h2>
						<p className="mt-1 text-sm text-[#5f6368]">{user?.email}</p>
					</div>
				</div>
				<button
					type="button"
					onClick={isEdit}
					className="rounded-lg border border-[#dadce0] px-4 py-2.5 text-sm font-medium text-[#673ab7] transition-colors hover:bg-[#f8f5fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#673ab7]"
				>
					Изменить профиль
				</button>
			</div>
			<div className="grid gap-5 pt-6 sm:grid-cols-2">
				<div>
					<p className="text-xs font-medium uppercase tracking-wide text-[#5f6368]">Имя</p>
					<p className="mt-2 text-sm text-[#202124]">{user?.firstName}</p>
				</div>
				<div>
					<p className="text-xs font-medium uppercase tracking-wide text-[#5f6368]">Фамилия</p>
					<p className="mt-2 text-sm text-[#202124]">{user?.lastName}</p>
				</div>
				<div className="sm:col-span-2">
					<p className="text-xs font-medium uppercase tracking-wide text-[#5f6368]">Электронная почта</p>
					<p className="mt-2 text-sm text-[#202124]">{user?.email}</p>
				</div>
			</div>
		</div>
	);
};
