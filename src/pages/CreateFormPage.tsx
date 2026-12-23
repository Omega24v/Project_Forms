import { useNavigate } from "react-router";
import { useAppSelector } from "../hooks/redux";
import { useEffect, useRef, useState } from "react";
import { createForm } from "../api/forms";

export const CreateFormPage = () => {
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const creationStarted = useRef(false);
	const navigate = useNavigate();
	const user = useAppSelector((state) => state.auth.user);

	useEffect(() => {
		if (!user || creationStarted.current) {
			return;
		}

		creationStarted.current = true;

		const createFormInApi = async () => {
			try {
				const createdForm = await createForm(user.id);

				navigate(`/forms/${createdForm.id}/edit`, { replace: true });
			} catch (error) {
				creationStarted.current = false;
				setErrorMessage(
					error instanceof Error ? error.message : "Не создать форму",
				);
			}
		};

		void createFormInApi();
	}, [navigate, user]);

	return <p>{errorMessage}</p>;
};
