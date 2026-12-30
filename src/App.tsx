import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AppLayout } from "./components/router/AppLayout";
import HomePage from "./pages/homePage/HomePage";
import GettingStartedPage from "./pages/GettingStartedPage";
import ExamplesPage from "./pages/ExamplesPage";
import { PlaygroundPage } from "./pages/PlaygroundPage";
import ApiReferencePage from "./pages/ApiReferencePage";
import AccessibilityPage from "./pages/AccessibilityPage";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/installation" element={<GettingStartedPage />} />
            <Route path="/examples" element={<ExamplesPage />} />
            <Route path="/playground" element={<PlaygroundPage />} />
            <Route path="/api-reference" element={<ApiReferencePage />} />
            <Route path="/accessibility" element={<AccessibilityPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
