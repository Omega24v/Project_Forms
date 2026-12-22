interface Props {
	user?: {
		firstName?: string;
		lastName?: string;
		email?: string;
	};
	isEdit: () => void;
}

export const ProfileView = ({ user, isEdit }: Props) => {
	return (
		<div>
			<button onClick={isEdit}>Edit Profile</button>
			<div>Avatar</div>
			<div>
				<p>{user?.firstName}</p>
				<p>{user?.lastName}</p>
				<p>{user?.email}</p>
			</div>
		</div>
	);
};
