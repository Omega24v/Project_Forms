import { useEffect, useState } from "react";
import { getForms } from "../api/forms";
import type { Form } from "../types/form";
import { useLocation } from "react-router";

export const HomePage = () => {
	const [forms, setForms] = useState<Form[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const location = useLocation();
	const message = (location.state as { message?: string } | null)?.message;
	const [visibleMessage, setVisibleMessage] = useState(message ?? null);

	useEffect(() => {
		const loadForms = async () => {
			try {
				const loadedForms = await getForms();
				setForms(loadedForms);
			} catch (error) {
				setError(
					error instanceof Error ? error.message : "Не удалось загрузить формы",
				);
			} finally {
				setIsLoading(false);
			}
		};
		loadForms();
	}, []);

	useEffect(() => {
		if (!message) return;

		const timerId = window.setTimeout(() => {
			setVisibleMessage(null);
		}, 2000);

		return () => window.clearTimeout(timerId);
	}, [message]);

	if (isLoading) return <p>Загрузка...</p>;
	if (error) return <p role="alert">Возникла ошибка {error}</p>;
	if (forms.length === 0) return <p>Форм нет.</p>;

	return (
		<>
			{visibleMessage && <p role="status">{visibleMessage}</p>}
			{forms.map(({ id, title, description, createdAt, responsesCount }) => {
				return (
					<div key={id}>
						<h2>{title}</h2>
						<p>Описание: {description}</p>
						<div>Создана: {createdAt}</div>
						<div>Кол-во ответов: {responsesCount}</div>
					</div>
				);
			})}
		</>
	);
};
