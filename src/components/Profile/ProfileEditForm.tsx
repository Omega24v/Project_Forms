import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

interface Props {
	user: {
		id: string;
		firstName: string;
		lastName: string;
		email: string;
	};
	onSave: (data: { firstName: string; lastName: string; email: string }) => void;
	onCancel: () => void;
	errorServerMessage: string | null;
	isEditing: boolean;
}

const schema = z.object({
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
});

export const ProfileEditForm = ({
	user,
	onSave,
	errorServerMessage,
	onCancel,
}: Props) => {
	const {
		register,
		handleSubmit,
		formState: { errors, isValid, isDirty },
	} = useForm({
		mode: "onChange",
		resolver: zodResolver(schema),
		defaultValues: {
			firstName: user.firstName,
			lastName: user.lastName,
			email: user.email,
		},
	});

	return (
		<div>
			<div className="mb-6 flex items-center justify-between gap-4">
				<div>
					<h2 className="text-lg font-medium text-[#202124]">Личные данные</h2>
					<p className="mt-1 text-sm text-[#5f6368]">Изменения сохранятся в вашем аккаунте.</p>
				</div>
				<button
					type="button"
					onClick={onCancel}
					className="rounded-lg px-3 py-2 text-sm font-medium text-[#5f6368] hover:bg-[#f1f3f4]"
				>
					Отмена
				</button>
			</div>
			<form onSubmit={handleSubmit(onSave)} className="space-y-5">
				{([
					["firstName", "Имя", "text"],
					["lastName", "Фамилия", "text"],
					["email", "Электронная почта", "email"],
				] as const).map(([field, label, type]) => {
					const fieldError = errors[field];
					return (
						<label key={field} className="block">
							<span className="mb-1.5 block text-sm font-medium text-[#3c4043]">{label}</span>
							<input
								type={type}
								{...register(field)}
								aria-invalid={Boolean(fieldError)}
								className="w-full max-w-xl rounded-lg border border-[#dadce0] px-3.5 py-3 text-sm text-[#202124] outline-none transition focus:border-[#673ab7] focus:ring-2 focus:ring-[#673ab7]/15"
							/>
							{fieldError && <span className="mt-1 block text-xs text-[#b3261e]">{fieldError.message}</span>}
						</label>
					);
				})}
				{errorServerMessage && <p role="alert" className="text-sm text-[#b3261e]">{errorServerMessage}</p>}
				<button
					type="submit"
					disabled={!isValid || !isDirty}
					className="rounded-lg bg-[#673ab7] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5e35b1] disabled:cursor-not-allowed disabled:bg-[#c7c7c7]"
				>
					Сохранить изменения
				</button>
			</form>
		</div>
	);
};
