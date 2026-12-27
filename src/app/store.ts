import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "../features/auth/authSlice";
import {
	clearStoredUser,
	loadStoredUser,
	saveStoredUser,
} from "../features/auth/authStorage";

export const store = configureStore({
	reducer: { auth: authSlice.reducer },
	preloadedState: {
		auth: {
			user: loadStoredUser(),
			status: "idle" as const,
			error: null,
		},
	},
});

store.subscribe(() => {
	const user = store.getState().auth.user;

	if (user) {
		saveStoredUser(user);
	} else {
		clearStoredUser();
	}
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
