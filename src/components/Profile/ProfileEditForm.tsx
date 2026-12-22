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
			<button type="button" className="cancel-edit" onClick={onCancel}>
				Отмена
			</button>
			<form onSubmit={handleSubmit(onSave)}>
				<label>
					<span>Имя</span>
					<input type="text" placeholder="Имя" {...register("firstName")} />
					<p>{errors.firstName?.message}</p>
				</label>
				<label>
					<span>Фамилия</span>
					<input type="text" placeholder="Фамилия" {...register("lastName")} />
					<p>{errors.lastName?.message}</p>
				</label>
				<label>
					<span>Электронная почта</span>
					<input type="email" placeholder="Почта" {...register("email")} />
					<p>{errors.email?.message}</p>
				</label>
				<button type="submit" disabled={!isValid || !isDirty}>
					Сохранить
				</button>
			</form>
			{errorServerMessage && <p role="alert">{errorServerMessage}</p>}
		</div>
	);
};
