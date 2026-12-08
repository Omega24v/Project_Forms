export type QuestionType = 'short' | 'long' | 'choice';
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
	type: QuestionType;
	title: string;
	required: boolean;
	order: number;
	choiceMode?: ChoiceMode;
	options?: string[];
}
