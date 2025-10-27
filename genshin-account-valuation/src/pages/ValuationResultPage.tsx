import React from 'react';
import { useNavigate } from 'react-router-dom';

const ValuationResultPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSell = () => {
    navigate('/create-listing');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 'bold' }}>￥3000 - ￥3800</h1>
        <p style={{ color: 'gray' }}>您的账号估值</p>
      </div>

      <div>
        <h2 style={{ fontSize: '24px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>核心价值驱动因素</h2>
        <div style={{ display: 'flex', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid #eee' }}>
          <span style={{ fontSize: '24px', marginRight: '15px' }}>🍁</span>
          <div>
            <p style={{ margin: 0, fontWeight: 'bold' }}>枫原万叶 (0命)</p>
            <p style={{ margin: 0, color: 'green' }}>+￥1000-￥1200</p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', padding: '15px 0' }}>
          <span style={{ fontSize: '24px', marginRight: '15px' }}>⚔️</span>
          <div>
            <p style={{ margin: 0, fontWeight: 'bold' }}>薙草之稻光</p>
            <p style={{ margin: 0, color: 'green' }}>+￥500-￥600</p>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <button onClick={handleSell} style={{ fontSize: '20px', padding: '15px 40px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          以此价格出售
        </button>
      </div>
    </div>
  );
};

export default ValuationResultPage;
