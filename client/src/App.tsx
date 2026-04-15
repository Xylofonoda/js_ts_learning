import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { TestPage } from './pages/TestPage';
import { ResultsPage } from './pages/ResultsPage';
import { TestResult } from './types';

export default function App() {
  const [result, setResult] = React.useState<TestResult | null>(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/test"
          element={<TestPage onComplete={setResult} />}
        />
        <Route
          path="/results"
          element={
            result ? (
              <ResultsPage result={result} onRetake={() => setResult(null)} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
