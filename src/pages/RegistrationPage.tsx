import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { registerUser } from "../api/auth";
import { useState } from "react";
import { useAppDispatch } from "../app/redux";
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
		<div className="flex min-h-screen items-center justify-center bg-[#f0ebf8] px-4 py-10">
			<title>Регистрация — Формы</title>
			<section className="w-full max-w-lg rounded-2xl border border-[#dadce0] border-t-8 border-t-[#673ab7] bg-white p-6 shadow-sm sm:p-9">
				<div className="mb-7">
					<p className="mb-3 text-sm font-medium text-[#673ab7]">Формы</p>
					<h1 className="text-3xl font-normal tracking-tight text-[#202124]">
						Создайте аккаунт
					</h1>
					<p className="mt-2 text-sm text-[#5f6368]">
						Заполните данные, чтобы начать создавать формы.
					</p>
				</div>
				<form onSubmit={handleSubmit(handlerRegistration)} className="space-y-4">
					{(
						[
							["firstName", "Имя", "Введите имя", "text"],
							["lastName", "Фамилия", "Введите фамилию", "text"],
							["email", "Электронная почта", "Введите почту", "email"],
							["password", "Пароль", "Введите пароль", "password"],
							[
								"confirmPassword",
								"Повторить пароль",
								"Повторите пароль",
								"password",
							],
						] as const
					).map(([field, label, placeholder, type]) => {
						const fieldError = errors[field];
						return (
							<label key={field} className="block">
								<span className="mb-1.5 block text-sm font-medium text-[#3c4043]">
									{label}
								</span>
								<input
									type={type}
									placeholder={placeholder}
									autoComplete={
										field === "password" ||
										field === "confirmPassword"
											? "new-password"
											: field === "email"
												? "email"
												: "given-name"
									}
									aria-invalid={Boolean(fieldError)}
									{...register(field)}
									className="w-full rounded-lg border border-[#dadce0] px-3.5 py-3 text-sm text-[#202124] outline-none transition focus:border-[#673ab7] focus:ring-2 focus:ring-[#673ab7]/15"
								/>
								{fieldError && (
									<span className="mt-1 block text-xs text-[#b3261e]">
										{fieldError.message}
									</span>
								)}
							</label>
						);
					})}
					{errorMessage && (
						<p role="alert" className="text-sm text-[#b3261e]">
							{errorMessage}
						</p>
					)}
					<button
						type="submit"
						disabled={!isValid}
						className="w-full rounded-lg bg-[#673ab7] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#5e35b1] disabled:cursor-not-allowed disabled:bg-[#c7c7c7]"
					>
						Зарегистрироваться
					</button>
				</form>
				<p className="mt-6 text-center text-sm text-[#5f6368]">
					Уже есть аккаунт?{" "}
					<Link
						to="/login"
						className="font-medium text-[#673ab7] hover:underline"
					>
						Войти
					</Link>
				</p>
			</section>
		</div>
	);
};
