import type { Question } from "../types";
import { questionTypeOptions } from "../types";
import type { QuestionKind } from "../types";
import { QuestionAnswerField } from "./QuestionAnswerField";

interface QuestionEditorCardProps {
	question: Question;
	index: number;
	onUpdate: (id: string, changes: Partial<Question>) => void;
	onChangeType: (question: Question, kind: QuestionKind) => void;
	onOptionChange: (question: Question, index: number, value: string) => void;
	onOptionRemove: (question: Question, index: number) => void;
	onOptionAdd: (question: Question) => void;
	onDuplicate: (question: Question) => void;
	onDelete: (id: string) => void;
}

export const QuestionEditorCard = ({
	question,
	index,
	onUpdate,
	onChangeType,
	onOptionChange,
	onOptionRemove,
	onOptionAdd,
	onDuplicate,
	onDelete,
}: QuestionEditorCardProps) => (
	<section className="overflow-hidden rounded-xl border border-[#dadce0] border-l-4 border-l-[#4285f4] bg-white shadow-sm">
		<div className="flex items-center justify-center pt-2" aria-hidden="true">
			<span className="text-xs tracking-[0.3em] text-[#bdc1c6]">•••</span>
		</div>
		<div className="px-5 pb-5 sm:px-6 sm:pb-6">
			<div className="flex flex-col gap-5 md:flex-row md:items-start">
				<div className="min-w-0 flex-1">
					<input
						value={question.title}
						onChange={(event) =>
							onUpdate(question.id, { title: event.target.value })
						}
						placeholder={`Вопрос ${index + 1}`}
						aria-label={`Текст вопроса ${index + 1}`}
						className="w-full border-0 border-b border-[#dadce0] bg-transparent px-0 py-2 text-base font-medium text-[#202124] outline-none transition placeholder:text-[#80868b] focus:border-b-2 focus:border-[#673ab7]"
					/>
				</div>
				<label className="flex w-full shrink-0 items-center gap-2 rounded-lg border border-[#dadce0] bg-white px-3 py-2 md:w-60">
					<i aria-hidden="true" className="lni lni-text-paragraph shrink-0 text-base text-[#5f6368]" />
					<select
						value={
							question.type === "choice"
								? (question.choiceMode ?? "radio")
								: question.type
						}
						onChange={(event) =>
							onChangeType(question, event.target.value as QuestionKind)
						}
						aria-label={`Тип вопроса ${index + 1}`}
						className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent text-sm text-[#3c4043] outline-none"
					>
						{questionTypeOptions.map((option) => (
							<option key={option.type} value={option.type}>
								{option.label}
							</option>
						))}
					</select>
					<i aria-hidden="true" className="lni lni-chevron-down shrink-0 text-base text-[#5f6368]" />
				</label>
			</div>

			<div className="mt-6 min-h-12">
				<QuestionAnswerField
					question={question}
					onOptionChange={(optionIndex, value) =>
						onOptionChange(question, optionIndex, value)
					}
					onOptionRemove={(optionIndex) => onOptionRemove(question, optionIndex)}
					onOptionAdd={() => onOptionAdd(question)}
				/>
			</div>

			<div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e8eaed] pt-4">
				<div className="flex items-center gap-1">
					<button
						type="button"
						onClick={() => onDuplicate(question)}
						aria-label={`Создать копию вопроса ${index + 1}`}
						title="Создать копию"
						className="rounded-full flex justify-center items-center size-10 text-[#5f6368] transition-colors hover:bg-[#f1f3f4]"
					>
						<i aria-hidden="true" className="lni lni-file-multiple text-xl" />
					</button>
					<button
						type="button"
						onClick={() => onDelete(question.id)}
						aria-label={`Удалить вопрос ${index + 1}`}
						title="Удалить вопрос"
						className="rounded-full flex justify-center items-center size-10  text-[#5f6368] transition-colors hover:bg-[#fce8e6] hover:text-[#b3261e]"
					>
						<i aria-hidden="true" className="lni lni-trash-3 text-xl" />
					</button>
				</div>
				<label className="inline-flex cursor-pointer items-center gap-3 text-sm text-[#3c4043]">
					<span>Обязательный вопрос</span>
					<input
						type="checkbox"
						role="switch"
						checked={question.required}
						onChange={(event) =>
							onUpdate(question.id, { required: event.target.checked })
						}
						aria-label={`Обязательный вопрос ${index + 1}`}
						className="form-required-switch"
					/>
				</label>
			</div>
		</div>
	</section>
);
