// "use client";
// import { useState, useEffect } from "react";

// export default function CRM() {
//   const [customers, setCustomers] = useState([]);
//   const [formData, setFormData] = useState({ name: "", email: "", phone: "", status: "Potansiyel" });
//   const API_URL = "http://127.0.0.1:5000/customers";

//   // Verileri Getir
//   const fetchCustomers = async () => {
//     const res = await fetch(API_URL);
//     const data = await res.json();
//     setCustomers(data);
//   };

//   useEffect(() => { fetchCustomers(); }, []);

//   // Müşteri Ekle
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     await fetch(API_URL, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(formData),
//     });
//     setFormData({ name: "", email: "", phone: "", status: "Potansiyel" });
//     fetchCustomers();
//   };

//   // Müşteri Sil
//  const deleteCustomer = async (id: string) => {
//   // id'nin gelip gelmediğini kontrol et
//   if (!id) return; 

//   // URL'nin backend ile tam eşleştiğinden emin ol
//   await fetch(`http://127.0.0.1:5000/customers/${id}`, { 
//     method: "DELETE" 
//   });
  
//   fetchCustomers(); // Listeyi yenile
// };

//   return (
//     <main style={{ padding: "40px", fontFamily: "sans-serif", backgroundColor: "#f4f7f6", minHeight: "100vh" }}>
//       <h1 style={{ color: "#2c3e50" }}>Müşteri Yönetim Sistemi (CRM)</h1>

//       {/* Müşteri Ekleme Formu */}
//       <section style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "8px", marginBottom: "30px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
//         <h3>Yeni Müşteri Ekle</h3>
//         <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
//           <input placeholder="Ad Soyad" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required style={inputStyle} />
//           <input placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required style={inputStyle} />
//           <input placeholder="Telefon" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} style={inputStyle} />
//           <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} style={inputStyle}>
//             <option value="Potansiyel">Potansiyel</option>
//             <option value="Ulaşıldı">Ulaşıldı</option>
//             <option value="Satış Tamam">Satış Tamam</option>
//           </select>
//           <button type="submit" style={btnStyle}>Kaydet</button>
//         </form>
//       </section>

//       {/* Müşteri Listesi */}
//       <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "#fff", borderRadius: "8px", overflow: "hidden" }}>
//         <thead>
//           <tr style={{ backgroundColor: "#2c3e50", color: "#fff", textAlign: "left" }}>
//             <th style={thStyle}>Ad Soyad</th>
//             <th style={thStyle}>Email</th>
//             <th style={thStyle}>Telefon</th>
//             <th style={thStyle}>Durum</th>
//             <th style={thStyle}>İşlem</th>
//           </tr>
//         </thead>
//         <tbody>
//           {customers.map((c: any) => (
//             <tr key={c.id } style={{ borderBottom: "1px solid #eee" }}>
//               <td style={tdStyle}>{c.name}</td>
//               <td style={tdStyle}>{c.email}</td>
//               <td style={tdStyle}>{c.phone}</td>
//               <td style={tdStyle}>
//                 <span style={{ ...statusBadge, backgroundColor: c.status === "Satış Tamam" ? "#2ecc71" : "#f1c40f" }}>{c.status}</span>
//               </td>
//               <td style={tdStyle}>
//                 <button onClick={() => deleteCustomer(c.id)} style={{ color: "red", border: "none", cursor: "pointer", background: "none" }}>Sil</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </main>
//   );
// }

// // Basit CSS stilleri
// const inputStyle = { padding: "10px", borderRadius: "4px", border: "1px solid #ddd", flex: 1, minWidth: "150px" };
// const btnStyle = { padding: "10px 20px", backgroundColor: "#3498db", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" };
// const thStyle = { padding: "15px" };
// const tdStyle = { padding: "15px" };
// const statusBadge = { padding: "4px 8px", borderRadius: "12px", color: "white", fontSize: "12px" };

//------------------------------

"use client";
import { useEffect, useState } from "react";

const API_URL = "https://python-crm-backend.onrender.com/customers";

interface Customer {
  id: string; name: string; email: string; phone: string; 
  status: string; notes: string; reminder_date: string; created_at: string;
}

export default function CRM() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", status: "Potansiyel", notes: "", reminder_date: "" });

  useEffect(() => { fetchCustomers(); }, []);

  const fetchCustomers = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setCustomers(data);
    } catch (err) { console.error("Hata:", err); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = isEditing ? "PUT" : "POST";
    await fetch(isEditing ? `${API_URL}/${selectedId}` : API_URL, {
      method: method, headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    setFormData({ name: "", email: "", phone: "", status: "Potansiyel", notes: "", reminder_date: "" });
    setIsEditing(false); fetchCustomers();
  };

  const updateStatus = async (id: string, newStatus: string) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    fetchCustomers();
  };

  const sendWhatsApp = (phone: string, name: string) => {
    window.open(`https://wa.me/${phone.replace(/\D/g,'')}?text=Merhaba ${name}`, '_blank');
  };

  // Sütun Renkleri
  const getStatusColor = (status: string) => {
    switch(status) {
      case "Satış Tamam": return "#22c55e";
      case "Kaybedildi": return "#ef4444";
      case "Görüşülüyor": return "#f59e0b";
      default: return "#3b82f6";
    }
  };

  return (
    <div style={{ padding: "15px", backgroundColor: "#f0f4f8", minHeight: "100vh", fontFamily: "sans-serif" }}>
      <header style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <h1 style={{ color: "#1e3a8a" }}>🚀 Smart CRM Pro</h1>
        <div style={{ display: "flex", gap: "10px" }}>
           <div style={badgeStyle}>Toplam: {customers.length}</div>
           <div style={{...badgeStyle, backgroundColor: "#ef4444"}}>Kaybedildi: {customers.filter(c=>c.status==="Kaybedildi").length}</div>
        </div>
      </header>

      {/* KANBAN BOARD */}
      <div style={{ display: "flex", gap: "15px", marginBottom: "30px", overflowX: "auto", paddingBottom: "15px", WebkitOverflowScrolling: "touch" }}>
        {["Potansiyel", "Görüşülüyor", "Satış Tamam", "Kaybedildi"].map(col => (
          <div key={col} style={kanbanCol}>
            <h4 style={{ borderBottom: `3px solid ${getStatusColor(col)}`, paddingBottom: "10px", color: "#1e293b" }}>{col}</h4>
            {customers.filter(c => c.status === col).map(c => (
              <div key={c.id} style={{...kanbanCard, borderLeft: `5px solid ${getStatusColor(col)}`}}>
                <strong>{c.name}</strong>
                <div style={{ fontSize: "11px", color: "#64748b" }}>📅 Hatırlatıcı: {c.reminder_date || "Yok"}</div>
                <div style={{ marginTop: "10px", display: "flex", gap: "5px", alignItems: "center" }}>
                  <button onClick={() => sendWhatsApp(c.phone, c.name)} style={smallBtn} title="WhatsApp">💬</button>
                  <button onClick={() => {setIsEditing(true); setSelectedId(c.id); setFormData(c)}} style={smallBtn} title="Düzenle">✏️</button>
                  <select 
                    value={c.status} 
                    onChange={(e) => updateStatus(c.id, e.target.value)} 
                    style={{ fontSize: "10px", padding: "2px", borderRadius: "4px" }}
                  >
                    <option value="Potansiyel">Potansiyel</option>
                    <option value="Görüşülüyor">Görüşülüyor</option>
                    <option value="Satış Tamam">Satış Tamam</option>
                    <option value="Kaybedildi">Kaybedildi</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
        <div style={cardStyle}>
          <h3>{isEditing ? "📝 Düzenle" : "👤 Yeni Ekle"}</h3>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <input placeholder="Ad Soyad" value={formData.name} onChange={e=>setFormData({...formData, name:e.target.value})} style={inputStyle} required />
            <input placeholder="Telefon" value={formData.phone} onChange={e=>setFormData({...formData, phone:e.target.value})} style={inputStyle} required />
            <select value={formData.status} onChange={e=>setFormData({...formData, status:e.target.value})} style={inputStyle}>
               <option value="Potansiyel">Potansiyel</option>
               <option value="Görüşülüyor">Görüşülüyor</option>
               <option value="Satış Tamam">Satış Tamam</option>
               <option value="Kaybedildi">Kaybedildi</option>
            </select>
            <input type="date" value={formData.reminder_date} onChange={e=>setFormData({...formData, reminder_date:e.target.value})} style={inputStyle} />
            <textarea placeholder="Notlar..." value={formData.notes} onChange={e=>setFormData({...formData, notes:e.target.value})} style={{...inputStyle, height: "80px"}} />
            <button type="submit" style={{...mainBtn, backgroundColor: isEditing ? "#f59e0b" : "#2563eb"}}>{isEditing ? "Değişiklikleri Kaydet" : "Sisteme Ekle"}</button>
            {isEditing && <button type="button" onClick={() => setIsEditing(false)} style={{background: "none", border: "none", cursor: "pointer", color: "gray"}}>Vazgeç</button>}
          </form>
        </div>

        <div style={{...cardStyle, overflowX: "auto"}}>
          <h3>Müşteri Listesi</h3>
          <div style={{overflowY: "auto", maxHeight: "400px"}}>
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "15px" }}>
              <thead><tr style={{ textAlign: "left", fontSize: "13px", color: "#94a3b8" }}><th>MÜŞTERİ</th><th>DURUM</th><th>TARİH</th><th>EYLEM</th></tr></thead>
              <tbody>
                {customers.map(c => (
                  <tr key={c.id} style={{ borderTop: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "10px 0" }}>{c.name}<br/><small>{c.phone}</small></td>
                    <td><span style={{ fontSize: "11px", backgroundColor: "#e2e8f0", padding: "2px 6px", borderRadius: "4px" }}>{c.status}</span></td>
                    <td style={{ fontSize: "12px" }}>{c.created_at}</td>
                    <td><button onClick={() => fetch(`${API_URL}/${c.id}`, {method:"DELETE"}).then(fetchCustomers)} style={{ color: "#ef4444", border: "none", background: "none", cursor: "pointer" }}>Sil</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// Stiller aynı kalıyor (Küçük dokunuşlar yapıldı)
const kanbanCol = { backgroundColor: "#e2e8f0", padding: "15px", borderRadius: "12px", minWidth: "260px", minHeight: "450px" };
const kanbanCard = { backgroundColor: "#fff", padding: "12px", borderRadius: "8px", marginBottom: "10px", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" };
const cardStyle = { backgroundColor: "#fff", padding: "20px", borderRadius: "15px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" };
const inputStyle = { padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1" };
const mainBtn = { padding: "12px", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" };
const smallBtn = { padding: "5px 8px", backgroundColor: "#f1f5f9", border: "none", borderRadius: "5px", cursor: "pointer" };
const badgeStyle = { padding: "8px 15px", backgroundColor: "#1e3a8a", color: "#fff", borderRadius: "20px", fontSize: "13px" };