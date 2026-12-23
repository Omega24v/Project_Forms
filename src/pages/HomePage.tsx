import { useEffect, useState } from "react";
import { getForms } from "../api/forms";
import type { Form } from "../types/form";
import { Link, useLocation } from "react-router";

export const HomePage = () => {
	const [forms, setForms] = useState<Form[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const location = useLocation();
	const message = (location.state as { message?: string } | null)?.message;
	const [visibleMessage, setVisibleMessage] = useState(message ?? null);

	useEffect(() => {
		const loadForms = async () => {
			try {
				const loadedForms = await getForms();
				setForms(loadedForms);
			} catch (error) {
				setError(
					error instanceof Error ? error.message : "Не удалось загрузить формы",
				);
			} finally {
				setIsLoading(false);
			}
		};
		loadForms();
	}, []);

	useEffect(() => {
		if (!message) return;

		const timerId = window.setTimeout(() => {
			setVisibleMessage(null);
		}, 2000);

		return () => window.clearTimeout(timerId);
	}, [message]);

	return (
		<div className="mx-auto max-w-5xl">
			{visibleMessage && (
				<p
					role="status"
					className="mb-5 rounded-xl border border-[#c6e7c8] bg-[#e6f4ea] px-4 py-3 text-sm text-[#137333]"
				>
					{visibleMessage}
				</p>
			)}
			<div className="mb-7 flex flex-wrap items-end justify-between gap-4">
				<div>
					<p className="mb-2 text-sm font-medium text-[#673ab7]">Рабочее пространство</p>
					<h1 className="text-3xl font-normal tracking-tight text-[#202124] sm:text-4xl">
						Мои формы
					</h1>
					<p className="mt-2 text-sm text-[#5f6368]">
						Создавайте формы и управляйте ответами в одном месте.
					</p>
				</div>
				<Link
					to="/forms/new"
					className="inline-flex items-center gap-2 rounded-lg bg-[#673ab7] px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#5e35b1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#673ab7]"
				>
					<span aria-hidden="true" className="text-lg leading-none">+</span>
					Создать форму
				</Link>
			</div>

			{isLoading ? (
				<div className="rounded-2xl border border-[#dadce0] bg-white px-6 py-16 text-center text-sm text-[#5f6368]">
					Загружаем формы…
				</div>
			) : error ? (
				<div
					role="alert"
					className="rounded-2xl border border-[#f2b8b5] bg-white px-6 py-5 text-sm text-[#b3261e]"
				>
					Не удалось загрузить формы: {error}
				</div>
			) : forms.length === 0 ? (
				<div className="rounded-2xl border border-dashed border-[#c4b5df] bg-white px-6 py-16 text-center">
					<div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-[#f3edfc] text-[#673ab7]">
						<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-7">
							<path d="M6 3.75h12a1.75 1.75 0 0 1 1.75 1.75v13A1.75 1.75 0 0 1 18 20.25H6a1.75 1.75 0 0 1-1.75-1.75v-13A1.75 1.75 0 0 1 6 3.75Z" stroke="currentColor" strokeWidth="1.5" />
							<path d="M8 8h8M8 12h8M8 16h4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
						</svg>
					</div>
					<h2 className="text-lg font-medium text-[#202124]">Здесь пока нет форм</h2>
					<p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#5f6368]">
						Создайте первую форму, чтобы начать собирать ответы.
					</p>
					<Link
						to="/forms/new"
						className="mt-5 inline-flex rounded-lg border border-[#dadce0] px-4 py-2.5 text-sm font-medium text-[#673ab7] transition-colors hover:bg-[#f8f5fc]"
					>
						Создать первую форму
					</Link>
				</div>
			) : (
				<>
					<div className="mb-3 flex items-center justify-between border-b border-[#dadce0] px-1 pb-3">
						<h2 className="text-sm font-medium text-[#3c4043]">Недавние формы</h2>
						<span className="text-xs text-[#5f6368]">{forms.length} всего</span>
					</div>
					<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{forms.map(({ id, title, description, createdAt, responsesCount }) => (
							<Link
								key={id}
								to={`/forms/${id}/edit`}
								className="group overflow-hidden rounded-xl border border-[#dadce0] bg-white transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#673ab7]"
							>
								<div className="h-2 bg-[#673ab7] transition-colors group-hover:bg-[#5e35b1]" />
								<div className="p-5">
									<h3 className="truncate text-base font-medium text-[#202124]">
										{title.trim() || "Форма без названия"}
									</h3>
									<p className="mt-2 min-h-10 text-sm leading-5 text-[#5f6368]">
										{description.trim() || "Добавьте описание формы"}
									</p>
									<div className="mt-5 flex items-center justify-between border-t border-[#f1f3f4] pt-3 text-xs text-[#5f6368]">
										<span>Создана: {createdAt}</span>
										<span>{responsesCount} ответов</span>
									</div>
								</div>
							</Link>
						))}
					</div>
				</>
			)}
		</div>
	);
};
