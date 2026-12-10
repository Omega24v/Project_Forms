import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface User {
	id: string;
	firstName: string;
	lastName: string;
	email: string;
}

type AuthStatus = "idle" | "loading" | "failed";

interface AuthState {
	user: User | null;
	status: AuthStatus;
	error: string | null;
}

const initialState: AuthState = {
	user: null,
	status: "idle",
	error: null,
};

export const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		loginSucceeded(state, action: PayloadAction<User>) {
			state.user = action.payload;
			state.status = "idle";
			state.error = null;
		},
		loggedOut(state) {
			state.user = null;
			state.status = "idle";
			state.error = null;
		},
	},
});

export const { loginSucceeded, loggedOut } = authSlice.actions;
