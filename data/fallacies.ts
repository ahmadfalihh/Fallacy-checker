
export interface Fallacy {
  name: string;
  description: string;
  simpleExample: string;
}

export const commonFallacies: Fallacy[] = [
  {
    name: 'Analogi Palsu',
    description: 'Menggunakan perbandingan (analogi) antara dua hal yang tidak benar-benar sebanding dalam aspek-aspek relevan, sehingga kesimpulan yang ditarik menjadi tidak valid.',
    simpleExample: 'Contoh: "Pemerintah seharusnya seperti perusahaan, dijalankan untuk mencari untung." (Analogi ini keliru karena tujuan fundamental pemerintah dan perusahaan sangat berbeda).',
  },
  {
    name: 'Generalisasi Berlebihan',
    description: 'Membuat kesimpulan tentang seluruh kelompok berdasarkan sampel yang terlalu kecil, tidak representatif, atau bias.',
    simpleExample: 'Contoh: "Saya bertemu dua orang dari kota X dan keduanya sombong. Semua orang dari kota X pasti sombong." (Dua orang tidak cukup untuk mewakili seluruh populasi kota).',
  },
  {
    name: 'Ad Hominem',
    description: 'Menyerang karakter atau sifat pribadi lawan bicara, bukannya membantah argumen yang mereka sampaikan.',
    simpleExample: 'Contoh: "Anda tidak mungkin benar tentang diet karena Anda sendiri kelebihan berat badan." (Kondisi fisik seseorang tidak membatalkan validitas argumennya tentang nutrisi).',
  },
  {
    name: 'Dilema Palsu (Hitam-Putih)',
    description: 'Menyajikan situasi seolah-olah hanya ada dua pilihan ekstrem, padahal sebenarnya ada banyak kemungkinan lain di antaranya.',
    simpleExample: 'Contoh: "Jika kamu tidak mendukung kebijakanku, berarti kamu musuh negara." (Seseorang bisa saja tidak setuju dengan kebijakan tertentu tanpa menjadi musuh negara).',
  },
  {
    name: 'Straw Man (Orang-orangan Sawah)',
    description: 'Salah merepresentasikan atau melebih-lebihkan argumen lawan agar lebih mudah diserang, kemudian menyerang versi argumen yang telah diputarbalikkan tersebut.',
    simpleExample: 'Contoh: A: "Saya pikir kita perlu meningkatkan anggaran untuk pendidikan." B: "Jadi kamu mau memotong anggaran pertahanan dan membiarkan negara kita tidak aman?"',
  },
  {
    name: 'Slippery Slope (Lereng Licin)',
    description: 'Berargumen bahwa jika satu langkah kecil diambil, itu akan memicu serangkaian peristiwa negatif yang tak terhindarkan dan berujung pada konsekuensi yang ekstrem, tanpa bukti yang cukup.',
    simpleExample: 'Contoh: "Jika kita mengizinkan anak-anak bermain game satu jam sehari, mereka akan menjadi kecanduan, berhenti belajar, dan masa depannya hancur."',
  },
  {
    name: 'Appeal to Emotion (Bujukan Emosional)',
    description: 'Mencoba memanipulasi emosi (seperti rasa takut, kasihan, atau bangga) untuk memenangkan argumen, bukannya menggunakan penalaran logis.',
    simpleExample: 'Contoh: "Anda harus setuju dengan proyek ini. Pikirkan semua orang yang akan kehilangan pekerjaan jika proyek ini dibatalkan." (Fokusnya pada rasa kasihan, bukan pada kelayakan proyek).',
  },
];
