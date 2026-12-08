import type { Form } from '../types/form';

const API_URL = 'http://localhost:3001';

export const getForms = async (): Promise<Form[]> => {
	const response = await fetch(`${API_URL}/forms`);

	if (!response.ok) {
		throw new Error(
			`Не удалось загрузить формы: ${response.status}: ${response.statusText}`,
		);
	}

	const forms: Form[] = await response.json();

	return forms;
};
