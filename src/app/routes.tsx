import { Navigate, Route, Routes } from "react-router";
import {
	HomePage,
	RegistrationPage,
	ProfilePage,
	NotFoundPage,
	LoginPage,
	CreateFormPage,
	FormPage,
} from "../pages";
import { AppLayout, GuestLayout } from "../layouts";

export const AppRoutes = () => {
	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route index element={<HomePage />} />
				<Route path="me" element={<ProfilePage />} />
				<Route path="forms/new" element={<CreateFormPage />} />
				<Route path="forms/:formId/edit" element={<FormPage />} />
			</Route>
			<Route element={<GuestLayout />}>
				<Route path="/login" element={<LoginPage />} />
				<Route path="/signup" element={<RegistrationPage />} />
			</Route>
			<Route path="/404" element={<NotFoundPage />} />
			<Route path="*" element={<Navigate to="/404" replace />} />
		</Routes>
	);
};
