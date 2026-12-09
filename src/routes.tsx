import { Navigate, Route, Routes } from "react-router"
import { HomePage, RegistrationPage, ProfilePage, NotFoundPage } from "./pages"

export const AppRoutes = () => {
	return (
		<Routes>
			<Route path="/" element={<HomePage />} />
			<Route path="/signup" element={<RegistrationPage />} />
			<Route path="/me" element={<ProfilePage />} />
			<Route path="/404" element={<NotFoundPage />} />
			<Route path="*" element={<Navigate to="/404" replace />} />
		</Routes>
	)
}
