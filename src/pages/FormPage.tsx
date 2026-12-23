export const FormPage = () => {
	return (
		<div className="mx-auto max-w-3xl">
			<div className="mb-6 flex flex-wrap items-center justify-between gap-3">
				<div>
					<p className="text-sm font-medium text-[#673ab7]">Редактор форм</p>
					<h1 className="mt-1 text-2xl font-normal tracking-tight text-[#202124]">Новая форма</h1>
				</div>
				<span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#5f6368] ring-1 ring-[#dadce0]">
					Черновик
				</span>
			</div>

			<div className="overflow-hidden rounded-2xl border border-[#dadce0] bg-white">
				<div className="h-3 bg-[#673ab7]" />
				<div className="border-b border-[#e8eaed] px-6 py-7 sm:px-9">
					<h2 className="text-3xl font-normal tracking-tight text-[#202124]">Форма без названия</h2>
					<p className="mt-3 text-sm leading-6 text-[#5f6368]">
						Добавьте название и описание, чтобы участники понимали, для чего эта форма.
					</p>
				</div>
				<div className="space-y-4 bg-[#f8f7fb] p-4 sm:p-6">
					<div className="rounded-xl border border-[#dadce0] bg-white p-5 sm:p-6">
						<div className="mb-4 flex items-center gap-3">
							<div className="grid size-9 place-items-center rounded-lg bg-[#f3edfc] text-[#673ab7]">
								<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
									<path d="M5 6h14M5 12h14M5 18h8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
								</svg>
							</div>
							<h3 className="text-sm font-medium text-[#202124]">Вопросы</h3>
						</div>
						<div className="rounded-lg border border-dashed border-[#dadce0] px-4 py-8 text-center">
							<p className="text-sm font-medium text-[#3c4043]">Здесь появятся вопросы формы</p>
							<p className="mt-1 text-xs leading-5 text-[#5f6368]">
								Редактор вопросов скоро будет доступен.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
