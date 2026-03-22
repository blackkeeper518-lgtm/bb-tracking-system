import React, { useState, useEffect } from 'react';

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
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'black',
      color: 'white',
      fontFamily: 'sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
      border: '4px solid rgba(147, 51, 234, 0.5)',
      borderRadius: '56px',
      boxShadow: '0 0 60px rgba(147, 51, 234, 0.3)'
    }}>
      {/* Background Glow */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '600px', height: '600px', backgroundColor: '#f55fff',
        borderRadius: '50%', opacity: 0.1, filter: 'blur(150px)', pointerEvents: 'none'
      }}></div>
      
      {/* Header */}
      <div style={{ marginTop: '80px', marginBottom: '48px', textAlign: 'center', zIndex: 10, cursor: 'pointer', userSelect: 'none' }} onDoubleClick={handleAdminAuth}>
        <h1 style={{ fontSize: '72px', fontWeight: '900', fontStyle: 'italic', color: '#f55fff', margin: 0, textTransform: 'uppercase' }}>
          {isAdminMode ? "ADMIN MODE" : "BB STORE"}
        </h1>
        <p style={{ fontSize: '12px', color: '#a1a1aa', letterSpacing: '0.6em', marginTop: '16px', fontWeight: 'bold' }}>
          {isAdminMode ? "BB BACKEND CONTROL" : "PREMIUM VIP SERVICE"}
        </p>
      </div>

      <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', zIndex: 10 }}>
        {isAdminMode ? (
          /* Admin View */
          <div style={{ width: '100%', maxWidth: '384px', padding: '48px', border: '4px dashed #f55fff', borderRadius: '48px', textAlign: 'center', backgroundColor: '#18181b' }}
               onDrop={(e) => { e.preventDefault(); handleFileUpload(e.dataTransfer.files[0]); }}
               onDragOver={(e) => e.preventDefault()}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🚀</div>
            <p style={{ color: '#f55fff', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '8px' }}>Master Access</p>
            <p style={{ fontSize: '11px', color: '#71717a', marginBottom: '32px' }}>ลากไฟล์ Flash มาวางตรงนี้</p>
            <button onClick={() => setIsAdminMode(false)} style={{ color: '#52525b', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', textTransform: 'uppercase', fontSize: '10px' }}>Back</button>
          </div>
        ) : (
          /* Customer View */
          <div style={{ width: '100%', maxWidth: '384px' }}>
            <div style={{ backgroundColor: 'rgba(24, 24, 27, 0.95)', padding: '28px', borderRadius: '40px', border: '1px solid rgba(245, 95, 255, 0.2)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
              <input type="tel" placeholder="กรอกเบอร์โทร..." style={{ width: '100%', backgroundColor: 'black', border: '2px solid #27272a', padding: '24px', borderRadius: '24px', textAlign: 'center', fontSize: '30px', color: 'white', outline: 'none', boxSizing: 'border-box' }} onChange={(e) => setPhone(e.target.value)} />
              <button onClick={() => setShipment(mockData[phone.replace(/-/g, '').trim()] || null)} style={{ width: '100%', backgroundColor: '#f55fff', color: 'black', fontWeight: '900', padding: '24px', borderRadius: '24px', fontSize: '24px', marginTop: '20px', border: 'none', cursor: 'pointer', textTransform: 'uppercase' }}>ค้นหาเลขพัสดุ</button>
            </div>
            <button onClick={() => window.location.href = 'https://line.me/ti/p/@007tecds'} style={{ width: '100%', backgroundColor: '#06C755', color: 'white', padding: '24px', borderRadius: '24px', fontWeight: '900', fontSize: '20px', marginTop: '24px', border: 'none', borderBottom: '4px solid #166534', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>ติดต่อแอดมิน (LINE)</button>
            
            {shipment && (
              <div style={{ backgroundColor: 'white', color: 'black', padding: '32px', borderRadius: '56px', textAlign: 'center', marginTop: '24px', borderTop: '8px solid #f55fff' }}>
                <div style={{ backgroundColor: 'black', color: '#f55fff', padding: '4px 16px', borderRadius: '4px', fontSize: '10px', marginBottom: '16px', display: 'inline-block' }}>FOUND MISSION</div>
                <p style={{ fontSize: '30px', fontWeight: '900', margin: '0 0 24px 0' }}>{shipment.tracking}</p>
                <button onClick={() => window.location.href=`https://www.flashexpress.co.th/tracking/?trackNo=${shipment.tracking}`} style={{ width: '100%', backgroundColor: 'black', color: 'white', padding: '20px', borderRadius: '16px', fontWeight: '900', border: 'none', cursor: 'pointer' }}>FOLLOW ORDER 🚚</button>
              </div>
            )}
          </div>
        )}
      </div>

      <p style={{ padding: '40px 0', fontSize: '9px', color: '#27272a', fontWeight: 'bold', letterSpacing: '0.5em', textTransform: 'uppercase', fontStyle: 'italic' }}>BB STORE COSMIC TECHNOLOGY</p>
    </div>
  );
}
