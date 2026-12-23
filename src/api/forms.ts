import type { Form } from "../types/form";

const API_URL = "http://localhost:3001";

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

export const createForm = async (ownerId: string): Promise<Form> => {
	const newForm: Form = {
		id: crypto.randomUUID(),
		ownerId,
		title: "",
		description: "",
		createdAt: new Date().toISOString().slice(0, 10),
		responsesCount: 0,
	};

	const response = await fetch(`${API_URL}/forms`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(newForm),
	});

	if (!response.ok) {
		throw new Error(
			`Не удалось создать форму, ${response.status}: ${response.statusText}`,
		);
	}

	const createdForm: Form = await response.json();
	return createdForm;
};
