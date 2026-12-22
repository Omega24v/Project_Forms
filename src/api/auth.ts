import type {
	LoginRequest,
	ProfileChanges,
	RegisterRequest,
	StoredUser,
	User,
} from "../features/auth/types";

const API_URL = "http://localhost:3001";

export const registerUser = async (data: RegisterRequest): Promise<User> => {
	const emailCheckResponse = await fetch(
		`${API_URL}/users?email=${encodeURIComponent(data.email)}`,
	);

	if (!emailCheckResponse.ok) {
		throw new Error("Не удалось проверить email");
	}

	const matchingUsers: User[] = await emailCheckResponse.json();

	if (matchingUsers.length > 0) {
		throw new Error("Этот email уже зарегистрирован");
	}

	const response = await fetch(`${API_URL}/users`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			...data,
			id: crypto.randomUUID(),
		}),
	});

	if (!response.ok) {
		throw new Error(
			`Не удалось зарегистрировать пользователя: ${response.status}: ${response.statusText}`,
		);
	}

	const createdUser: RegisterRequest & { id: string } = await response.json();

	return {
		id: createdUser.id,
		firstName: createdUser.firstName,
		lastName: createdUser.lastName,
		email: createdUser.email,
	};
};

export const loginUser = async (data: LoginRequest): Promise<User> => {
	const response = await fetch(
		`${API_URL}/users?email=${encodeURIComponent(data.email)}`,
	);

	if (!response.ok) {
		throw new Error("Не удалось выполнить вход");
	}

	const [storedUser] = (await response.json()) as StoredUser[];

	if (!storedUser || storedUser.password !== data.password) {
		throw new Error("Неверный email или пароль!");
	}

	const { id, firstName, lastName, email } = storedUser;

	return {
		id,
		firstName,
		lastName,
		email,
	};
};

export const updateUserProfile = async (
	userId: string,
	changes: ProfileChanges,
): Promise<User> => {
	const emailCheckResponse = await fetch(
		`${API_URL}/users?email=${encodeURIComponent(changes.email)}`,
	);

	if (!emailCheckResponse.ok) {
		throw new Error("Не удалось проверить email");
	}

	const matchingUser: User[] = await emailCheckResponse.json();

	const emailBelongsToAnotherUser = matchingUser.some(
		(matchingUser) => matchingUser.id !== userId,
	);

	if (emailBelongsToAnotherUser) {
		throw new Error("Этот email уже зарегистрирован");
	}

	const response = await fetch(`${API_URL}/users/${userId}`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(changes),
	});

	if (!response.ok) {
		throw new Error(
			`Не удалось обновить пользователя: ${response.status}: ${response.statusText}`,
		);
	}

	const updatedUser = await response.json();
	const { firstName, lastName, email } = updatedUser;

	return {
		id: userId,
		firstName: firstName,
		lastName: lastName,
		email: email,
	};
};
