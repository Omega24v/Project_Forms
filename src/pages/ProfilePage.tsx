import { useState } from "react";
import { ProfileView } from "../components/Profile/ProfileView";
import { useAppDispatch, useAppSelector } from "../app/redux";
import { ProfileEditForm } from "../components/Profile/ProfileEditForm";
import { updateUserProfile } from "../api/auth";
import { updateProfile } from "../features/auth/authSlice";
import type { ProfileChanges } from "../features/auth/types";

export const ProfilePage = () => {
	const [isEditing, setIsEditing] = useState(false);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const user = useAppSelector((state) => state.auth.user);
	const dispatch = useAppDispatch();

	if (!user) {
		return null;
	}

	const handleSaveChanges = async (profileChanges: ProfileChanges) => {
		const { firstName, lastName, email } = profileChanges;
		setErrorMessage(null);

		try {
			const userChanges = await updateUserProfile(user.id, {
				firstName,
				lastName,
				email,
			});

			dispatch(updateProfile(userChanges));
			setIsEditing(false);
		} catch (error) {
			setErrorMessage(
				error instanceof Error ? error.message : "Не удалось сохранить изменения",
			);
		}
	};

	const handleCancel = () => {
		setErrorMessage(null);
		setIsEditing(false);
	};

	return (
		<div className="mx-auto max-w-3xl">
			<div className="mb-6">
				<p className="mb-2 text-sm font-medium text-[#673ab7]">
					Настройки аккаунта
				</p>
				<h1 className="text-3xl font-normal tracking-tight text-[#202124]">
					Профиль
				</h1>
				<p className="mt-2 text-sm text-[#5f6368]">
					Управляйте личными данными аккаунта.
				</p>
			</div>

			{isEditing ? (
				<div className="rounded-2xl border border-[#dadce0] bg-white p-6 sm:p-8">
					<ProfileEditForm
						user={user}
						errorServerMessage={errorMessage}
						onSave={handleSaveChanges}
						onCancel={handleCancel}
						isEditing={isEditing}
					/>
				</div>
			) : (
				<div className="rounded-2xl border border-[#dadce0] bg-white p-6 sm:p-8">
					<ProfileView user={user} isEdit={() => setIsEditing(true)} />
				</div>
			)}
		</div>
	);
};
