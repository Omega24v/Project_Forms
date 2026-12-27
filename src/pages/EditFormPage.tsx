import { useState } from "react";
import { useFormEditor } from "../features/forms/hooks/useFormEditor";
import { QuestionEditorCard, QuestionTypeMenu } from "../features/forms/components";
import type { QuestionKind } from "../features/forms/types";

export const FormPage = () => {
	const [isTypeMenuOpen, setIsTypeMenuOpen] = useState(false);
	const editor = useFormEditor();

	const handleAddQuestion = (kind: QuestionKind) => {
		editor.addQuestion(kind);
		setIsTypeMenuOpen(false);
	};

	return (
		<div className="mx-auto max-w-3xl">
			<div className="mb-6 flex flex-wrap items-center justify-between gap-3">
				<div>
					<p className="text-sm font-medium text-[#673ab7]">Редактор форм</p>
					<h1 className="mt-1 text-2xl font-normal tracking-tight text-[#202124]">
						Новая форма
					</h1>
				</div>
			</div>

			<div className="overflow-visible rounded-2xl border border-[#dadce0] bg-white">
				<div className="h-3 rounded-t-2xl bg-[#673ab7]" />
				<div className="border-b border-[#e8eaed] px-6 py-7 sm:px-9">
					<input
						value={editor.title}
						onChange={(event) => editor.setTitle(event.target.value)}
						placeholder="Форма без названия"
						aria-label="Название формы"
						className="w-full border-0 border-b border-transparent bg-transparent px-0 py-1 text-3xl font-normal tracking-tight text-[#202124] outline-none placeholder:text-[#80868b] focus:border-[#dadce0]"
					/>
					<textarea
						rows={2}
						value={editor.description}
						onChange={(event) => editor.setDescription(event.target.value)}
						placeholder="Описание формы"
						aria-label="Описание формы"
						className="mt-3 w-full resize-y border-0 border-b border-transparent bg-transparent px-0 py-2 text-sm leading-6 text-[#5f6368] outline-none placeholder:text-[#80868b] focus:border-[#dadce0]"
					/>
				</div>

				<div className="space-y-4 bg-[#f8f7fb] p-4 sm:p-6">
					{editor.questions.map((question, index) => (
						<QuestionEditorCard
							key={question.id}
							question={question}
							index={index}
							onUpdate={editor.updateQuestion}
							onChangeType={editor.changeQuestionType}
							onOptionChange={editor.updateOption}
							onOptionRemove={editor.removeOption}
							onOptionAdd={editor.addOption}
							onDuplicate={editor.duplicateQuestion}
							onDelete={editor.deleteQuestion}
						/>
					))}
					<QuestionTypeMenu
						isOpen={isTypeMenuOpen}
						onToggle={() => setIsTypeMenuOpen((current) => !current)}
						onSelect={handleAddQuestion}
					/>
				</div>
			</div>
		</div>
	);
};
