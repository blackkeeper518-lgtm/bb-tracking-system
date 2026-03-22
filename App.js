import React, { useState, useEffect } from 'react';

// --- [ ส่วนตกแต่งสีสันแบบฝังในตัว ] ---
const inlineStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Kanit:ital,wght@0,400;0,900;1,900&display=swap');
  
  :root { --bb-purple: #f55fff; --bb-glow: #9333ea; }
  body { margin: 0; background: black; font-family: 'Kanit', sans-serif; -webkit-font-smoothing: antialiased; }

  .bb-container { min-h: 100vh; color: white; display: flex; flex-direction: column; items-center; padding: 1.5rem; relative: true; overflow: hidden; border: 4px solid rgba(147,51,234,0.5); rounded: 3.5rem; shadow: 0 0 60px rgba(147,51,234,0.3); }
  .bb-glow-bg { position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 600px; height: 600px; background: var(--bb-purple); rounded: 100%; opacity: 0.1; blur: 150px; pointer-events: none; }
  
  /* หัวข้อร้าน (ทางเข้าลับ) */
  .bb-header { margin-top: 5rem; margin-bottom: 3rem; text-align: center; relative: true; z-index: 10; select: none; cursor: pointer; }
  .bb-title { font-size: 4.5rem; font-weight: 900; font-style: italic; tracking: tightest; color: var(--bb-purple); line-height: 1; text-transform: uppercase; animation: bbPulseGlow 3s infinite; }
  .bb-subtitle { font-size: 12px; color: #a1a1aa; text-transform: uppercase; tracking: 0.6em; margin-top: 1rem; font-weight: bold; font-style: italic; }

  /* กล่องค้นหา */
  .bb-search-box { bg: rgba(24,24,27,0.95); padding: 1.75rem; rounded: 2.5rem; border: 1px solid rgba(245,95,255,0.2); backdrop-blur: xl; shadow: 2xl; }
  .bb-input { width: 100%; bg: black; border: 2px solid #27272a; padding: 1.5rem; rounded: 1.5rem; text-align: center; font-size: 1.875rem; color: white; outline: none; transition: all 0.2s; }
  .bb-input:focus { border-color: var(--bb-purple); }
  .bb-btn-search { width: 100%; bg: var(--bb-purple); color: black; font-weight: 900; padding: 1.5rem; rounded: 1.5rem; font-size: 1.5rem; margin-top: 1.25rem; shadow: lg; text-transform: uppercase; border: none; cursor: pointer; transition: transform 0.1s; }
  .bb-btn-search:active { transform: scale(0.95); }

  /* ปุ่ม LINE */
  .bb-btn-line { width: 100%; bg: #06C755; color: white; padding: 1.5rem; rounded: 1.5rem; font-weight: 900; font-size: 1.25rem; display: flex; items-center; justify-center; gap: 0.75rem; border: none; border-bottom: 4px solid #166534; shadow: lg; cursor: pointer; margin-top: 1.5rem; text-decoration: none; transition: transform 0.1s; }
  .bb-btn-line:active { transform: scale(0.95); }

  /* กล่องแอดมิน */
  .bb-admin-box { width: 100%; p: 3rem; border: 4px dashed var(--bb-purple); rounded: 3rem; text-align: center; bg: #18181b; shadow: 2xl; animation: bbSlideIn 0.5s; }
  
  /* Animation */
  @keyframes bbPulseGlow { 0%, 100% { text-shadow: 0 0 15px rgba(245,95,255,0.5); } 50% { text-shadow: 0 0 30px rgba(245,95,255,0.7); } }
  @keyframes bbSlideIn { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
`;

export default function BBStore() {
  const [phone, setPhone] = useState('');
  const [shipment, setShipment] = useState(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [mockData, setMockData] = useState({});

  useEffect(() => {
    const savedData = localStorage.getItem('bb_data');
    if (savedData) {
      try { setMockData(JSON.parse(savedData)); } catch (e) { setMockData({}); }
    }
  }, []);

  const handleAdminAuth = () => {
    if (!isAdminMode) {
      const pass = prompt("BB Secure Key (Drakside Only):");
      if (pass === "168") setIsAdminMode(true);
    } else {
      setIsAdminMode(false);
    }
  };

  const handleFileUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const rows = text.split('\n');
      const newData = { ...mockData };
      let count = 0;
      rows.forEach((row, index) => {
        if (index === 0) return;
        const cols = row.split(/\t|,/);
        if (cols.length > 11) {
          const tracking = cols[3]?.trim();
          const customerPhone = cols[11]?.replace(/-/g, '').trim();
          if (customerPhone && tracking) {
            newData[customerPhone] = { tracking };
            count++;
          }
        }
      });
      localStorage.setItem('bb_data', JSON.stringify(newData));
      setMockData(newData);
      alert(`✅ BB STORE: อัปเดต ${count} บ้าน เรียบร้อย!`);
    };
    reader.readAsText(file);
  };

  return (
    <>
      <style>{inlineStyle}</style>
      <div className="bb-container Kanit">
        <div className="bb-glow-bg"></div>
        
        <div className="bb-header" onDoubleClick={handleAdminAuth}>
          <h1 className="bb-title">
            {isAdminMode ? "ADMIN PANEL" : "BB STORE"}
          </h1>
          <p className="bb-subtitle">
            {isAdminMode ? "BB BACKEND CONTROL" : "PREMIUM VIP SERVICE"}
          </p>
        </div>

        <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', position: 'relative', zIndex: 10 }}>
          {isAdminMode ? (
            <div className="bb-admin-box">
              <div style={{ fontSize: '3.75rem', marginBottom: '1rem', animation: 'bounce 1s infinite' }}>🚀</div>
              <p style={{ color: 'var(--bb-purple)', fontWeight: 'bold', textTransform: 'uppercase', tracking: 'widest', marginBottom: '0.5rem' }}>Master Access</p>
              <p style={{ fontSize: '0.75rem', color: '#71717a', marginBottom: '2rem', fontStyle: 'italic' }}>ลากไฟล์ Flash มาวางตรงนี้</p>
              <button onClick={() => setIsAdminMode(false)} style={{ fontSize: '0.75rem', color: '#52525b', textDecoration: 'underline', textTransform: 'uppercase', background: 'none', border: 'none', cursor: 'pointer' }}>Back to Customer View</button>
            </div>
          ) : (
            <div style={{ width: '100%', maxWidth: '24rem', spaceY: '1.5rem' }}>
              <div className="bb-search-box">
                <input type="tel" placeholder="กรอกเบอร์โทร..." className="bb-input" onChange={(e) => setPhone(e.target.value)} />
                <button onClick={() => setShipment(mockData[phone.replace(/-/g, '').trim()] || null)} className="bb-btn-search">ค้นหาสถานะ VIP</button>
              </div>
              <a href="https://line.me/ti/p/@007tecds" className="bb-btn-line">ติดต่อแอดมิน (LINE)</a>
              {shipment && (
                <div style={{ background: 'white', color: 'black', padding: '2rem', rounded: '3.5rem', textAlign: 'center', shadow: '2xl', borderTop: '8px solid var(--bb-purple)', display: 'flex', flexDirection: 'column', itemsCenter: 'center', marginTop: '1.5rem', animation: 'bbSlideIn 0.3s' }}>
                  <div style={{ background: 'black', color: 'var(--bb-purple)', padding: '0.25rem 1rem', rounded: '0.25rem', fontSize: '10px', fontFamily: 'monospace', marginBottom: '1rem', textTransform: 'uppercase', fontStyle: 'italic' }}>>> Mission Found</div>
                  <p style={{ fontSize: '1.875rem', fontFamily: 'monospace', fontWeight: '900', marginBottom: '1.5rem' }}>{shipment.tracking}</p>
                  <a href={`https://www.flashexpress.co.th/tracking/?trackNo=${shipment.tracking}`} style={{ width: '100%', bg: 'black', color: 'white', padding: '1.25rem', rounded: '1rem', fontWeight: '900', textTransform: 'uppercase', textDecoration: 'none' }}>FOLLOW ORDER 🚚</a>
                </div>
              )}
            </div>
          )}
        </div>

        <p style={{ padding: '2.5rem 0', fontSize: '9px', color: '#27272a', fontWeight: 'bold', tracking: '0.5em', textTransform: 'uppercase', fontStyle: 'italic', position: 'relative', zIndex: 10, textAlign: 'center' }}>BB STORE COSMIC TECHNOLOGY</p>
      </div>
    </style>
  );
}
