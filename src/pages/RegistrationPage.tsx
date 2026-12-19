import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { registerUser } from "../api/auth";
import { useState } from "react";
import { useAppDispatch } from "../hooks/redux";
import { loginSucceeded } from "../features/auth/authSlice";
import { Link, useNavigate } from "react-router";

const schema = z
	.object({
		firstName: z
			.string()
			.min(1, "Имя обезательное поле")
			.min(2, "Имя должно быть не менее 2 символов"),
		lastName: z
			.string()
			.min(1, "Фамилия обезательное поле")
			.min(2, "Фамилия должна быть не менее 2 символов"),
		email: z
			.string()
			.min(1, "Почта обезательное поле")
			.regex(/^\S+@\S+\.\S+$/, "Неправильно введена почта"),
		password: z.string().min(5, "Пароль должен содержать минимум 5 символов"),
		confirmPassword: z.string().min(1, "Повторите пароль"),
	})
	.refine((values) => values.password === values.confirmPassword, {
		message: "Пароли не совпадают",
		path: ["confirmPassword"],
	});

export const RegistrationPage = () => {
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isValid },
	} = useForm({
		mode: "onChange",
		resolver: zodResolver(schema),
	});

	const handlerRegistration = async (formData: z.infer<typeof schema>) => {
		const { firstName, lastName, email, password } = formData;

		setErrorMessage(null);

		try {
			const createdUser = await registerUser({
				firstName,
				lastName,
				email,
				password,
			});

			dispatch(loginSucceeded(createdUser));
			reset();
			navigate("/");
		} catch (error) {
			setErrorMessage(
				error instanceof Error ? error.message : "Не удалось зарегистрироваться",
			);
		}
	};

	return (
		<div>
			<title>SignUp</title>

			<h1>Регистрация</h1>
			<form onSubmit={handleSubmit(handlerRegistration)}>
				<label>
					<span>Имя</span>
					<input placeholder="Введите имя" {...register("firstName")} />
					<p>{errors.firstName?.message}</p>
				</label>
				<label>
					<span>Фамилия</span>
					<input placeholder="Введите фамилию" {...register("lastName")} />
					<p>{errors.lastName?.message}</p>
				</label>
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
				<label>
					<span>Повторить пароль</span>
					<input
						type="password"
						placeholder="Повторите пароль"
						{...register("confirmPassword")}
					/>
					<p>{errors.confirmPassword?.message}</p>
				</label>
				<button type="submit" disabled={!isValid}>
					Регистрация
				</button>
				<div>У вас есть аккаунт? <Link to="/login">Войти</Link></div>
				<p>{errorMessage}</p>
			</form>
		</div>
	);
};
