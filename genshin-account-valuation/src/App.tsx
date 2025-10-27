import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ValuationStartPage from './pages/ValuationStartPage';
import AnalysisInProgressPage from './pages/AnalysisInProgressPage';
import ValuationResultPage from './pages/ValuationResultPage';
import CreateListingPage from './pages/CreateListingPage';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ValuationStartPage />} />
        <Route path="/analysis" element={<AnalysisInProgressPage />} />
        <Route path="/result" element={<ValuationResultPage />} />
        <Route path="/create-listing" element={<CreateListingPage />} />
      </Routes>
    </Router>
  );
};

export default App;
