import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import { InterviewProvider } from "./context/InterviewContext";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <InterviewProvider>
          <AppRouter />
        </InterviewProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;