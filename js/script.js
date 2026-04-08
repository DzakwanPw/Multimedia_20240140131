// 1. Alert untuk Kolom Foto
const fotoSection = document.getElementById('clickFoto');
fotoSection.addEventListener('click', function(e) {
    // Memastikan alert tidak muncul saat mengklik gambar itu sendiri jika ingin (opsional)
    alert("Ini Adalah Foto Saya.");
});

// 2. Alert untuk Kolom Video
const videoSection = document.getElementById('clickVideo');
videoSection.addEventListener('click', function(e) {
    // Mencegah alert muncul saat menekan tombol play/pause video
    if (e.target.tagName !== 'VIDEO' && e.target.tagName !== 'SOURCE') {
        alert("Ini Adalah Video Perkenalan Saya.");
    }
});

// 3. Alert untuk Kolom Audio
const audioSection = document.getElementById('clickAudio');
audioSection.addEventListener('click', function(e) {
    // Mencegah alert muncul saat menekan tombol play/pause audio
    if (e.target.tagName !== 'AUDIO' && e.target.tagName !== 'SOURCE') {
        alert("Ini Adalah Audio Saya.");
    }
});