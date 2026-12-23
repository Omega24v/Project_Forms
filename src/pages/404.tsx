import { Link } from "react-router"

export const NotFoundPage = () => {
	return (
		<div className="flex min-h-screen items-center justify-center bg-[#f0ebf8] px-4 py-10">
			<title>Страница не найдена — Формы</title>
			<div className="w-full max-w-lg rounded-2xl border border-[#dadce0] bg-white p-8 text-center shadow-sm sm:p-12">
				<p className="text-sm font-medium tracking-wide text-[#673ab7]">ОШИБКА 404</p>
				<h1 className="mt-4 text-3xl font-normal tracking-tight text-[#202124]">Страница не найдена</h1>
				<p className="mt-3 text-sm leading-6 text-[#5f6368]">Проверьте адрес или вернитесь к своим формам.</p>
				<Link
					to="/"
					className="mt-7 inline-flex rounded-lg bg-[#673ab7] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#5e35b1]"
				>
					Вернуться к формам
				</Link>
			</div>
		</div>
	)
}
