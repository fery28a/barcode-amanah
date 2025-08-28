import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Barcode from 'react-barcode';

const API_URL = 'http://localhost:5001/api/items';

// Komponen untuk dicetak (kembalikan barcode SVG)
const BarcodeToPrint = ({ innerRef, item, weight, barcodeValue }) => (
  <div ref={innerRef}> {/* Wrapper div ini akan diambil innerHTML-nya */}
    {item && (
      <div className="barcode-print-container">
        <h3>{item.namaItem}</h3>
        <p>Kode: {item.kodeItem}</p>
        <Barcode 
          value={barcodeValue} 
          format="CODE128"
          width={1.5}
          height={30}
          displayValue={false}
        />
        <p>{barcodeValue}</p> 
        <p>Berat: {(parseInt(weight, 10) / 1000).toFixed(2)} Kg</p>
      </div>
    )}
  </div>
);

const BarcodeGenerator = ({ jenis, title }) => {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [weight, setWeight] = useState('');
  const componentRef = useRef();

  // FUNGSI HANDLEPRINT DENGAN METODE ISOLASI TOTAL
  const handlePrint = () => {
    if (!componentRef.current || !componentRef.current.innerHTML.trim()) {
      alert("Gagal mencetak: Tidak ada konten untuk dicetak.");
      return;
    }

    const contentToPrint = componentRef.current.innerHTML;

    // CSS yang dibutuhkan, dimasukkan langsung ke dokumen cetak
    const printStyles = `
      .barcode-print-container {
        width: 60mm;
        height: 60mm;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        border: 0.5mm solid black;
        box-sizing: border-box;
        padding: 2mm;
        font-family: Arial, sans-serif;
        font-size: 8pt;
        text-align: center;
      }
      .barcode-print-container h3 { margin: 0; padding: 0; font-size: 9pt; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
      .barcode-print-container p { margin: 0; padding: 0; line-height: 1.2; }
      .barcode-print-container svg { margin: 2mm 0; display: block; max-width: 100%; height: auto; }
    `;

    const iframe = document.createElement('iframe');
    iframe.style.position = 'absolute';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = 'none';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    // Buat dokumen HTML lengkap secara manual
    doc.write(`
      <html>
        <head>
          <title>Print Barcode</title>
          <style>${printStyles}</style>
        </head>
        <body>
          ${contentToPrint}
        </body>
      </html>
    `);
    doc.close();
    
    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      document.body.removeChild(iframe);
    }, 250); // Jeda singkat untuk memastikan semua konten dimuat
  };

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get(`${API_URL}?jenis=${jenis}`);
        setItems(response.data);
      } catch (error) {
        console.error("Gagal mengambil data item:", error);
      }
    };
    fetchItems();
    setSelectedItem(null);
    setWeight('');
  }, [jenis]);

  const barcodeValue = selectedItem && weight
    ? `20${selectedItem.kodeItem}${String(weight).padStart(6, '0')}`
    : '';

  return (
    <div>
      <h1>{title}</h1>
      <div className="item-selection" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '2rem' }}>
        {items.map(item => (
          <div key={item._id} onClick={() => setSelectedItem(item)} style={{ border: `2px solid ${selectedItem?._id === item._id ? 'crimson' : 'grey'}`, padding: '10px 15px', cursor: 'pointer', borderRadius: '5px' }}>
            {item.namaItem} ({item.kodeItem})
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="barcode-section" style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '5px' }}>
          <h2>Item Terpilih: {selectedItem.namaItem}</h2>
          <label htmlFor="weight" style={{ fontWeight: 'bold' }}>Input Berat (gram):</label>
          <input id="weight" type="number" placeholder="Contoh: 1500" value={weight} onChange={(e) => { if (e.target.value.length <= 6) { setWeight(e.target.value); } }} style={{ display: 'block', margin: '10px 0', padding: '8px', width: '200px' }}/>

          {weight && (
            <>
              {/* Komponen ini sekarang hanya berfungsi sebagai sumber HTML */}
              <div style={{ display: 'none' }}>
                <BarcodeToPrint innerRef={componentRef} item={selectedItem} weight={weight} barcodeValue={barcodeValue} />
              </div>
              
              <h3 style={{ marginTop: '20_px' }}>Preview Barcode:</h3>
              <div style={{ width: '60mm', border: '1px dashed #ccc', padding: '5px' }}>
                <div className="barcode-print-container" style={{border: 'none'}}>
                  <h3>{selectedItem.namaItem}</h3>
                  <p>Kode: {selectedItem.kodeItem}</p>
                  <Barcode value={barcodeValue} format="CODE128" width={1.5} height={30} displayValue={false}/>
                  <p>{barcodeValue}</p>
                  <p>Berat: {(parseInt(weight, 10) / 1000).toFixed(2)} Kg</p>
                </div>
              </div>
              
              <button onClick={handlePrint} style={{ padding: '10px 15px', cursor: 'pointer', marginTop: '10px' }}>
                Cetak Barcode
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default BarcodeGenerator;