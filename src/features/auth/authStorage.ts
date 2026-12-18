import type { User } from "./types";

const STORAGE_KEY = "forms-auth-user";

const isUser = (value: unknown): value is User => {
	return (
		typeof value === "object" &&
		value !== null &&
		"id" in value &&
		typeof value.id === "string" &&
		"firstName" in value &&
		typeof value.firstName === "string" &&
		"lastName" in value &&
		typeof value.lastName === "string" &&
		"email" in value &&
		typeof value.email === "string"
	);
};

export const loadStoredUser = (): User | null => {
	const storedValue = localStorage.getItem(STORAGE_KEY);

	if (storedValue === null) {
		return null;
	}

	try {
		const parsedValue: unknown = JSON.parse(storedValue);

		if (isUser(parsedValue)) {
			return parsedValue;
		}
	} catch (error) {
		console.log("Произошла ошибка при получении пользователя", error);
	}

	clearStoredUser();
	return null;
};

export const saveStoredUser = (user: User): void => {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
};

export const clearStoredUser = () => {
	localStorage.removeItem(STORAGE_KEY);
};
