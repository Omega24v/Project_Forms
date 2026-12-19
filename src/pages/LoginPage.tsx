import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { loginUser } from "../api/auth";
import { useState } from "react";
import { useAppDispatch } from "../hooks/redux";
import { loginSucceeded } from "../features/auth/authSlice";
import { useLocation, useNavigate } from "react-router";

const schema = z.object({
	email: z
		.string()
		.min(1, "Почта обезательное поле")
		.regex(/^\S+@\S+\.\S+$/, "Неправильно введена почта"),
	password: z.string().min(5, "Пароль должен содержать минимум 5 символов"),
});

export const LoginPage = () => {
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const location = useLocation();
	const message = (location.state as { message?: string } | null)?.message;
	
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isValid },
	} = useForm({
		mode: "onChange",
		resolver: zodResolver(schema),
	});

	const handlerLogin = async (formData: z.infer<typeof schema>) => {
		const { email, password } = formData;

		setErrorMessage(null);

		try {
			const loginDataUser = await loginUser({
				email,
				password,
			});

			dispatch(loginSucceeded(loginDataUser));
			reset();
			navigate("/");
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : "Не удалось войти");
		}
	};

	return (
		<div>
			<title>Login</title>

			<h1>Войти</h1>

			{message && <p role="status">{message}</p>}
			<form onSubmit={handleSubmit(handlerLogin)}>
				<label>
					<span>Электронная почта</span>
					<input
						type="email"
						placeholder="Введите почту"
						{...register("email")}
					/>
					<p>{errors.email?.message}</p>
				</label>
				<label>
					<span>Пароль</span>
					<input
						type="password"
						placeholder="Введите пароль"
						{...register("password")}
					/>
					<p>{errors.password?.message}</p>
				</label>
				<button type="submit" disabled={!isValid}>
					Войти
				</button>
				<p>{errorMessage}</p>
			</form>
		</div>
	);
};
