export type ProfileChanges = Pick<User, "firstName" | "lastName" | "email">;
export interface RegistrationFormValues {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	confirmPassword: string;
}

export interface RegisterRequest {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
}

export interface User {
	id: string;
	firstName: string;
	lastName: string;
	email: string;
}

export interface LoginRequest {
	email: string;
	password: string;
}

export interface StoredUser extends User {
	password: string;
}
