import "./index.css";
import App from "./App.tsx";
import { StrictMode } from "react";
import { theme } from "./theme/index.tsx";
import { ThemeProvider } from "@mui/material";
import { createRoot } from "react-dom/client";
import { AppContextProvider } from "./context/provider.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<AppContextProvider>
			<ThemeProvider theme={theme}>
				<App />
			</ThemeProvider>
		</AppContextProvider>
	</StrictMode>
);
