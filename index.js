const celsiusEl = document.getElementById("celsius");
const fahrenheitEl = document.getElementById("fahrenheit");
const kelvinEl = document.getElementById("kelvin");

// Fungsi untuk menghitung konversi suhu
// Parameter 'event' berisi informasi tentang input yang diubah user
function hitungSuhu(event) {
  
  // Mengambil nilai dari input yang diubah user
  // Tanda + di depan berfungsi mengubah string menjadi angka (misal "30" jadi 30)
  // event.target mengacu pada input yang sedang diubah (celsius, fahrenheit, atau kelvin)
  // event.target.value adalah teks yang diketik user di input htmml
  const nilaiSekarang = +event.target.value;

  // SWITCH digunakan untuk memilih kode mana yang akan dijalankan
  // berdasarkan nama input yang diubah (celsius, fahrenheit, atau kelvin)
  // event.target.name berisi nilai atribut "name" dari input (misal: "celsius")
  switch (event.target.name) {
    
    // Kode ini dijalankan JIKA user mengubah input celsius
    case "celsius":
      // Rumus: Kelvin = Celsius + 273.32
      // toFixed(2) membatasi angka desimal menjadi 2 digit (misal: 23.45)
      kelvinEl.value = (nilaiSekarang + 273.32).toFixed(2);
      
      // Rumus: Fahrenheit = (Celsius * 1.8) + 32
      fahrenheitEl.value = (nilaiSekarang * 1.8 + 32).toFixed(2);
      break; // break mengakhiri kode untuk case celsius

    // Kode ini dijalankan JIKA user mengubah input fahrenheit
    case "fahrenheit":
      // Rumus: Celsius = (Fahrenheit - 32) / 1.8
      celsiusEl.value = ((nilaiSekarang - 32) / 1.8).toFixed(2);
      
      // Rumus: Kelvin = ((Fahrenheit - 32) / 1.8) + 273.32
      kelvinEl.value = ((nilaiSekarang - 32) / 1.8 + 273.32).toFixed(2);
      break; // break mengakhiri kode untuk case fahrenheit

    // Kode ini dijalankan JIKA user mengubah input kelvin
    case "kelvin":
      // Rumus: Celsius = Kelvin - 273.32
      celsiusEl.value = (nilaiSekarang - 273.32).toFixed(2);
      
      // Rumus: Fahrenheit = ((Kelvin - 273.32) * 1.8) + 32
      fahrenheitEl.value = ((nilaiSekarang - 273.32) * 1.8 + 32).toFixed(2);
      break; // break mengakhiri kode untuk case kelvin

    // Kode ini dijalankan JIKA tidak ada case yang cocok (hampir tidak pernah terjadi)
    default:
      break; // tidak melakukan apa-apa
  }
}