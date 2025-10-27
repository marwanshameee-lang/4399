import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const analysisSteps = [
  '正在分析您的五星角色...',
  '正在比对市场交易数据...',
  '正在计算版本强度价值...',
  '分析完成！'
];

const AnalysisInProgressPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prevStep => {
        if (prevStep < analysisSteps.length - 1) {
          return prevStep + 1;
        }
        clearInterval(interval);
        return prevStep;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentStep === analysisSteps.length - 1) {
      setTimeout(() => {
        navigate('/result');
      }, 1000);
    }
  }, [currentStep, navigate]);

  return (
    <div style={{ textAlign: 'center', paddingTop: '150px' }}>
      <div className="loader" style={{ margin: 'auto', border: '8px solid #f3f3f3', borderTop: '8px solid #3498db', borderRadius: '50%', width: '60px', height: '60px', animation: 'spin 2s linear infinite' }}></div>
      <p style={{ marginTop: '20px', fontSize: '18px' }}>{analysisSteps[currentStep]}</p>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AnalysisInProgressPage;
