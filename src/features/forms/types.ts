export type QuestionKind = "short" | "long" | "radio" | "checkbox" | "choice";
export type ChoiceMode = 'checkbox' | 'radio';

export interface Form {
	id: string;
	ownerId: string;
	title: string;
	description: string;
	createdAt: string;
	responsesCount: number;
}

export interface Question {
	id: string;
	formId: string;
	type: QuestionKind;
	title: string;
	required: boolean;
	order: number;
	choiceMode?: ChoiceMode;
	options?: string[];
}

export const questionTypeOptions: {
	type: QuestionKind;
	label: string;
	description: string;
}[] = [
	{
		type: "short",
		label: "Короткий текст",
		description: "Краткий ответ в одну строку",
	},
	{
		type: "long",
		label: "Длинный текст",
		description: "Развёрнутый ответ",
	},
	{
		type: "radio",
		label: "Один вариант",
		description: "Выбор одного ответа",
	},
	{
		type: "checkbox",
		label: "Несколько вариантов",
		description: "Выбор одного или нескольких ответов",
	},
];
