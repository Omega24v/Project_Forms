import type { Question } from "../types";

interface QuestionAnswerFieldProps {
	question: Question;
	onOptionChange?: (index: number, value: string) => void;
	onOptionRemove?: (index: number) => void;
	onOptionAdd?: () => void;
}

const inputClass =
	"w-full border-0 border-b border-[#dadce0] bg-transparent px-0 py-2 text-sm text-[#202124] outline-none transition placeholder:text-[#80868b] focus:border-b-2 focus:border-[#673ab7]";

export const QuestionAnswerField = ({
	question,
	onOptionChange,
	onOptionRemove,
	onOptionAdd,
}: QuestionAnswerFieldProps) => {
	if (question.type === "short") {
		return (
			<input
				type="text"
				placeholder="Краткий ответ"
				disabled
				className={`${inputClass} max-w-md cursor-default`}
			/>
		);
	}

	if (question.type === "long") {
		return (
			<textarea
				rows={3}
				placeholder="Развёрнутый ответ"
				disabled
				className={`${inputClass} max-w-xl resize-y cursor-default`}
			/>
		);
	}

	return (
		<div className="space-y-2.5">
			{(question.options ?? []).map((option, index) => (
				<div key={`${question.id}-${index}`} className="flex items-center gap-3">
					<span
						aria-hidden="true"
						className={`grid size-[18px] shrink-0 place-items-center border border-[#70757a] ${
							question.choiceMode === "checkbox"
								? "rounded-sm"
								: "rounded-full"
						}`}
					/>
					<input
						value={option}
						onChange={(event) => onOptionChange?.(index, event.target.value)}
						aria-label={`Текст варианта ${index + 1}`}
						className="w-full max-w-sm border-0 border-b border-dotted border-[#dadce0] bg-transparent py-1.5 text-sm text-[#3c4043] outline-none focus:border-[#673ab7]"
					/>
					{(question.options?.length ?? 0) > 1 && (
						<button
							type="button"
							onClick={() => onOptionRemove?.(index)}
							aria-label={`Удалить вариант ${index + 1}`}
							className="rounded-full p-1 text-[#70757a] hover:bg-[#f1f3f4] hover:text-[#b3261e]"
						>
							<i aria-hidden="true" className="lni lni-xmark text-base" />
						</button>
					)}
				</div>
			))}
			<button
				type="button"
				onClick={onOptionAdd}
				className="ml-7 mt-1 text-sm font-medium text-[#673ab7] hover:underline"
			>
				+ Добавить вариант
			</button>
		</div>
	);
};
