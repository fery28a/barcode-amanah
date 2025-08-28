// src/pages/PrintTest.jsx

import React, { useRef } from 'react';

// Komponen ini tidak perlu dibungkus forwardRef lagi
const ComponentToPrint = ({ innerRef }) => {
  return (
    <div ref={innerRef} style={{ padding: '50px' }}>
      <h1>INI ADALAH TES CETAK STABIL ✅</h1>
      <p>Jika Anda bisa melihat ini di print preview, metodenya berhasil.</p>
    </div>
  );
};

const PrintTest = () => {
  const componentRef = useRef();

  const handlePrint = () => {
    // 1. Ambil HTML dari komponen yang ingin dicetak
    const printContent = componentRef.current.innerHTML;
    
    // 2. Buat iframe tersembunyi
    const iframe = document.createElement('iframe');
    iframe.style.position = 'absolute';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = 'none';
    document.body.appendChild(iframe);

    // 3. Tulis konten dan style ke dalam iframe
    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write('<html><head><title>Print</title>');
    // Salin semua tag <style> dan <link> dari halaman utama ke iframe
    doc.write(document.head.innerHTML);
    doc.write('</head><body>');
    doc.write(printContent); // Masukkan konten utama
    doc.write('</body></html>');
    doc.close();

    // 4. Panggil fungsi print pada iframe
    iframe.contentWindow.focus(); // Diperlukan untuk beberapa browser
    iframe.contentWindow.print();

    // 5. Hapus iframe setelah beberapa saat
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1000); // Diberi jeda agar proses print tidak terganggu
  };

  return (
    <div>
      <h1>Halaman Tes Cetak Stabil</h1>
      
      {/* Komponen yang akan dicetak kini menggunakan "innerRef" biasa */}
      <div style={{ display: 'none' }}>
        <ComponentToPrint innerRef={componentRef} />
      </div>

      <button onClick={handlePrint} style={{ padding: '20px', fontSize: '1.2rem' }}>
        KLIK UNTUK TES CETAK STABIL
      </button>
    </div>
  );
};

export default PrintTest;