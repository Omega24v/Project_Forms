import { questionTypeOptions } from "../types";
import type { QuestionKind } from "../types";

interface QuestionTypeMenuProps {
	isOpen: boolean;
	onToggle: () => void;
	onSelect: (kind: QuestionKind) => void;
}

const questionTypeIconClass: Record<QuestionKind, string> = {
	short: "lni-text-paragraph",
	long: "lni-align-text-left",
	checkbox: "lni-check-square-2",
	radio: "lni-check-circle-1",
};

export const QuestionTypeMenu = ({
	isOpen,
	onToggle,
	onSelect,
}: QuestionTypeMenuProps) => (
	<div className="relative flex justify-center pt-1">
		<button
			type="button"
			aria-expanded={isOpen}
			aria-haspopup="menu"
			onClick={onToggle}
			className="inline-flex items-center gap-2 rounded-lg bg-[#673ab7] px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#5e35b1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#673ab7]"
		>
			<span aria-hidden="true" className="text-xl leading-none">
				+
			</span>
			Добавить вопрос
		</button>

		{isOpen && (
			<div
				role="menu"
				aria-label="Тип нового вопроса"
				className="absolute bottom-full z-10 mb-2 w-full max-w-sm overflow-hidden rounded-xl border border-[#dadce0] bg-white p-1.5 shadow-lg"
			>
				{questionTypeOptions.map((option) => (
					<button
						key={option.type}
						type="button"
						role="menuitem"
						onClick={() => onSelect(option.type)}
						className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-[#f5f1fb] focus-visible:bg-[#f5f1fb] focus-visible:outline-none"
					>
						<span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#f3edfc] text-[#673ab7]">
							<i
								aria-hidden="true"
								className={`lni ${questionTypeIconClass[option.type]} text-xl`}
							/>
						</span>
						<span className="min-w-0">
							<span className="block text-sm font-medium text-[#202124]">
								{option.label}
							</span>
							<span className="mt-0.5 block text-xs text-[#5f6368]">
								{option.description}
							</span>
						</span>
					</button>
				))}
			</div>
		)}
	</div>
);
