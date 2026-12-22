import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "./types";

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
		updateProfile(state, action: PayloadAction<User>) {
			state.user = action.payload;
			state.status = "idle";
			state.error = null;
		},
	},
});

export const { loginSucceeded, loggedOut, updateProfile } = authSlice.actions;
