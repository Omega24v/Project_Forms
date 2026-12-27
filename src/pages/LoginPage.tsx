import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { loginUser } from "../api/auth";
import { useState } from "react";
import { useAppDispatch } from "../app/redux";
import { loginSucceeded } from "../features/auth/authSlice";
import { Link, useLocation, useNavigate } from "react-router";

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
		<div className="flex min-h-screen items-center justify-center bg-[#f0ebf8] px-4 py-10">
			<title>Войти — Формы</title>
			<section className="w-full max-w-md rounded-2xl border border-[#dadce0] border-t-8 border-t-[#673ab7] bg-white p-6 shadow-sm sm:p-9">
				<div className="mb-8">
					<p className="mb-3 text-sm font-medium text-[#673ab7]">Формы</p>
					<h1 className="text-3xl font-normal tracking-tight text-[#202124]">
						С возвращением
					</h1>
					<p className="mt-2 text-sm text-[#5f6368]">
						Войдите, чтобы продолжить работу с формами.
					</p>
				</div>
				{message && (
					<p
						role="status"
						className="mb-5 rounded-lg bg-[#f3edfc] px-4 py-3 text-sm text-[#4a306e]"
					>
						{message}
					</p>
				)}
				<form onSubmit={handleSubmit(handlerLogin)} className="space-y-5">
					<label className="block">
						<span className="mb-1.5 block text-sm font-medium text-[#3c4043]">
							Электронная почта
						</span>
						<input
							type="email"
							placeholder="Введите почту"
							autoComplete="email"
							aria-invalid={Boolean(errors.email)}
							{...register("email")}
							className="w-full rounded-lg border border-[#dadce0] px-3.5 py-3 text-sm text-[#202124] outline-none transition focus:border-[#673ab7] focus:ring-2 focus:ring-[#673ab7]/15"
						/>
						{errors.email && (
							<span className="mt-1 block text-xs text-[#b3261e]">
								{errors.email.message}
							</span>
						)}
					</label>
					<label className="block">
						<span className="mb-1.5 block text-sm font-medium text-[#3c4043]">
							Пароль
						</span>
						<input
							type="password"
							placeholder="Введите пароль"
							autoComplete="current-password"
							aria-invalid={Boolean(errors.password)}
							{...register("password")}
							className="w-full rounded-lg border border-[#dadce0] px-3.5 py-3 text-sm text-[#202124] outline-none transition focus:border-[#673ab7] focus:ring-2 focus:ring-[#673ab7]/15"
						/>
						{errors.password && (
							<span className="mt-1 block text-xs text-[#b3261e]">
								{errors.password.message}
							</span>
						)}
					</label>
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
						Войти
					</button>
				</form>
				<p className="mt-6 text-center text-sm text-[#5f6368]">
					Нет аккаунта?{" "}
					<Link
						to="/signup"
						className="font-medium text-[#673ab7] hover:underline"
					>
						Зарегистрироваться
					</Link>
				</p>
			</section>
		</div>
	);
};
