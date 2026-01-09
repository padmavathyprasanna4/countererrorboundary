import ErrorBoundary from "./components/ErrorBoundary";
import Counter from "./components/Counter";

function App() {
  return (
    <ErrorBoundary>
      <Counter />
    </ErrorBoundary>
  );
}

export default App;
