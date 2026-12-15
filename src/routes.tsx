import { Navigate, Route, Routes } from "react-router"
import { HomePage, RegistrationPage, ProfilePage, NotFoundPage, LoginPage } from "./pages"
import { AppLayout } from "./AppLayout"

export const AppRoutes = () => {
	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route index element={<HomePage />} />
				<Route path="me" element={<ProfilePage />} />
			</Route>
			<Route path="/signup" element={<RegistrationPage />} />
			<Route path="/login" element={<LoginPage />} />
			<Route path="/404" element={<NotFoundPage />} />
			<Route path="*" element={<Navigate to="/404" replace />} />
		</Routes>
	)
}
