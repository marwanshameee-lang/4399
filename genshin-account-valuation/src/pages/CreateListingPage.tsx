import React, { useState } from 'react';

const CreateListingPage: React.FC = () => {
  const [title, setTitle] = useState('冒险58级，2命雷神、万叶带专武');
  const [price, setPrice] = useState('3400');
  const [description, setDescription] = useState('');

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h1>创建您的商品</h1>
      <form>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="title" style={{ display: 'block', marginBottom: '5px' }}>标题</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="price" style={{ display: 'block', marginBottom: '5px' }}>价格 (￥)</label>
          <input
            type="text"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="description" style={{ display: 'block', marginBottom: '5px' }}>个性化描述</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            placeholder="可以补充一些账号的亮点、圣遗物情况等..."
          />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>上传游戏截图</label>
          <input type="file" multiple />
        </div>
        <button
          type="submit"
          style={{ fontSize: '18px', padding: '12px 30px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          发布至市场
        </button>
      </form>
    </div>
  );
};

export default CreateListingPage;
