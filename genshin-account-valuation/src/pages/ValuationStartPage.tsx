import React from 'react';
import { useNavigate } from 'react-router-dom';

const ValuationStartPage: React.FC = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/analysis');
  };

  return (
    <div style={{ textAlign: 'center', paddingTop: '100px' }}>
      <h1>开始估值</h1>
      <div style={{ margin: '50px' }}>
        <button style={{ fontSize: '18px', padding: '15px 30px', margin: '10px' }} onClick={handleStart}>
          关联您的 HoYoverse 账号（推荐）
        </button>
        <button style={{ fontSize: '18px', padding: '15px 30px', margin: '10px' }} onClick={handleStart}>
          手动填写账号信息
        </button>
      </div>
      <p style={{ color: 'gray' }}>
        安全、只读分析，我们绝不保存您的密码
      </p>
    </div>
  );
};

export default ValuationStartPage;
