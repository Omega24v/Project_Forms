import { useEffect, useState } from 'react';
import { getForms } from './api/forms';
import type { Form } from './types/form';
import './App.css';

export const App = () => {
	const [forms, setForms] = useState<Form[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const loadForms = async () => {
			try {
				const loadedForms = await getForms();
				setForms(loadedForms);
			} catch (error) {
				setError(
					error instanceof Error ? error.message : 'Не удалось загрузить формы',
				);
			} finally {
				setIsLoading(false);
			}
		};

		loadForms();
	}, []);

	if (isLoading) return <p>Загрузка...</p>;
	if (error) return <p role="alert">Возникла ошибка {error}</p>;
	if (forms.length === 0) return <p>Форм нет.</p>;

	return (
		<>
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
