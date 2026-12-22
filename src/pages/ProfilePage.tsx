import { useState } from "react";
import { ProfileView } from "../components/Profile/ProfileView";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { ProfileEditForm } from "../components/Profile/ProfileEditForm";
import type { ProfileChanges } from "../features/auth/types";
import { updateUserProfile } from "../api/auth";
import { updateProfile } from "../features/auth/authSlice";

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
		<div className="profile-card">
			<h1>Профиль</h1>

			{isEditing ? (
				<ProfileEditForm
					user={user}
					errorServerMessage={errorMessage}
					onSave={handleSaveChanges}
					onCancel={handleCancel}
					isEditing={isEditing}
				/>
			) : (
				<ProfileView user={user} isEdit={() => setIsEditing(true)} />
			)}
		</div>
	);
};
