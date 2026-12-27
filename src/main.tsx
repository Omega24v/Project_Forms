import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router'
import { store } from './app/store.ts'
import { App } from './app/App.tsx'
import { Provider } from 'react-redux'
import './styles/index.css'
import './styles/lineicons.css'

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<Provider store={store}>
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</Provider>
	</StrictMode>
)
