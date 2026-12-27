import { useState } from "react";
import type { Question } from "../types";
import type { QuestionKind } from "../types";

const createQuestion = (kind: QuestionKind, order: number): Question => {
	const isChoice = kind === "radio" || kind === "checkbox";

	return {
		id: crypto.randomUUID(),
		formId: "",
		type: isChoice ? "choice" : kind,
		title: "",
		required: false,
		order,
		...(isChoice
			? {
					choiceMode: kind === "checkbox" ? "checkbox" : "radio",
					options: ["Вариант 1"],
				}
			: {}),
	};
};

const createInitialQuestion = (): Question => ({
	id: crypto.randomUUID(),
	formId: "",
	type: "short",
	title: "",
	required: false,
	order: 0,
});

export const useFormEditor = () => {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [questions, setQuestions] = useState<Question[]>(() => [
		createInitialQuestion(),
	]);

	const updateQuestion = (id: string, changes: Partial<Question>) => {
		setQuestions((current) =>
			current.map((question) =>
				question.id === id ? { ...question, ...changes } : question,
			),
		);
	};

	const addQuestion = (kind: QuestionKind) => {
		setQuestions((current) => [...current, createQuestion(kind, current.length)]);
	};

	const changeQuestionType = (question: Question, kind: QuestionKind) => {
		const isChoice = kind === "radio" || kind === "checkbox";
		updateQuestion(question.id, {
			type: isChoice ? "choice" : kind,
			choiceMode: isChoice
				? kind === "checkbox"
					? "checkbox"
					: "radio"
				: undefined,
			options: isChoice ? question.options ?? ["Вариант 1"] : undefined,
		});
	};

	const updateOption = (question: Question, index: number, value: string) => {
		updateQuestion(question.id, {
			options: (question.options ?? []).map((option, optionIndex) =>
				optionIndex === index ? value : option,
			),
		});
	};

	const addOption = (question: Question) => {
		updateQuestion(question.id, {
			options: [
				...(question.options ?? []),
				`Вариант ${(question.options?.length ?? 0) + 1}`,
			],
		});
	};

	const removeOption = (question: Question, index: number) => {
		updateQuestion(question.id, {
			options: question.options?.filter((_, optionIndex) => optionIndex !== index),
		});
	};

	const duplicateQuestion = (question: Question) => {
		const duplicate: Question = {
			...question,
			id: crypto.randomUUID(),
			title: question.title ? `${question.title} (копия)` : "",
			order: questions.length,
			options: question.options ? [...question.options] : undefined,
		};
		setQuestions((current) => [...current, duplicate]);
	};

	const deleteQuestion = (id: string) => {
		setQuestions((current) =>
			current
				.filter((question) => question.id !== id)
				.map((question, order) => ({ ...question, order })),
		);
	};

	return {
		title,
		setTitle,
		description,
		setDescription,
		questions,
		addQuestion,
		updateQuestion,
		changeQuestionType,
		updateOption,
		addOption,
		removeOption,
		duplicateQuestion,
		deleteQuestion,
	};
};
