import { Question } from "./../features/forms/types";
import { getQuestionsByFormId } from "./forms";
import type { Form, Question } from "../features/forms/types";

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

export const getForm = async (formId: string): Promise<Form> => {
	const response = await fetch(`${API_URL}/forms/${formId}`);

	if (!response.ok) {
		throw new Error("Не удалось загрузить форму");
	}

	return response.json();
};

export const getQuestionsByFormId = async (formId: string): Promise<Question[]> => {
	const response = await fetch(
		`${API_URL}/questions?formId=${encodeURIComponent(formId)}`,
	);

	if (!response.ok) {
		throw new Error(`Не удалось загрузить вопросы: ${response.status}`);
	}

	return response.json();
};

export const updateForm = async (
	formId: string,
	changes: Partial<Pick<Form, "title" | "description">>,
): Promise<Form> => {
	const response = await fetch(`${API_URL}/forms/${encodeURIComponent(formId)}`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(changes),
	});

	if (!response.ok) {
		throw new Error(`Не удалось обновить форму: ${response.status}`);
	}

	return response.json() as Promise<Form>;
};

export const saveQuestion = async (
	formId: string,
	questionData: Question,
): Promise<Question> => {
	const response = await fetch(
		`${API_URL}/questions?id=${encodeURIComponent(questionData.id)}&formId=${encodeURIComponent(formId)}`,
	);

	if (!response.ok) {
		throw new Error(`Ошибка проверки вопроса: ${response.status}`);
	}

	const question: Question[] = await response.json();

	if (question.length === 0) {
		const pushNewQuestion = await fetch(`${API_URL}/questions`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				...questionData,
				formId,
			}),
		});

		if (!pushNewQuestion.ok) {
			throw new Error(`Не удалось сохранить вопрос: ${pushNewQuestion.status}`);
		}

		return pushNewQuestion.json() as Promise<Question>;
	}

	const updateQuestion = await fetch(
		`${API_URL}/questions/${encodeURIComponent(questionData.id)}`,
		{
			method: "PATCH",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ questionData, formId }),
		},
	);

	if (!updateQuestion.ok) {
		throw new Error(`Не удалось обновить вопрос: ${updateQuestion.status}`);
	}

	return updateQuestion.json();
};

export const deleteQuestion = async (formId: string): Promise<Response> => {
	const response = await fetch(`${API_URL}/questions/${encodeURIComponent(formId)}`, {
		method: "DELETE",
	});

	if (!response.ok) {
		throw new Error(`Не удалось удалить вопрос: ${response.status}`);
	}

	return response;
};
