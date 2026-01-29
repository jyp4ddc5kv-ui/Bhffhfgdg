// مشغل الصوت
let currentAudio = null;
let isPlaying = false;

// تشغيل الصوت
function playAudio(url, title) {
    // إغلاق أي صوت شغال
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }
    
    // تشغيل الصوت الجديد
    currentAudio = new Audio(url);
    currentAudio.play();
    isPlaying = true;
    
    // تحديث مشغل الصوت
    const currentSurahElement = document.getElementById('currentSurah');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const audioPlayer = document.getElementById('audioPlayer');
    
    if (currentSurahElement) {
        currentSurahElement.textContent = title;
    }
    
    if (playPauseBtn) {
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    }
    
    if (audioPlayer) {
        audioPlayer.classList.add('active');
    }
    
    // تحديث وقت التشغيل
    currentAudio.addEventListener('timeupdate', updatePlayerTime);
    
    // عند انتهاء الصوت
    currentAudio.addEventListener('ended', function() {
        if (audioPlayer) {
            audioPlayer.classList.remove('active');
        }
        isPlaying = false;
    });
    
    // إشعار
    showNotification(`جاري تشغيل ${title} 🌙`, "info");
}

// تشغيل أذكار التسبيح
function playTasbeehAudio() {
    playAudio(surahsAbdulbasit[0].audio, "أذكار التسبيح");
    showNotification("جاري تشغيل أذكار التسبيح", "info");
}

// تشغيل تلاوة رمضانية
function playRamadanAudio() {
    playAudio(surahsMinshawi[0].audio, "تلاوة رمضانية");
    showNotification("جاري تشغيل تلاوة رمضانية 🌙", "success");
}

// تحديث وقت التشغيل
function updatePlayerTime() {
    if (!currentAudio) return;
    
    const playerTimeElement = document.getElementById('playerTime');
    if (!playerTimeElement) return;
    
    const current = Math.floor(currentAudio.currentTime);
    const duration = Math.floor(currentAudio.duration || 0);
    
    const currentMinutes = Math.floor(current / 60);
    const currentSeconds = current % 60;
    const durationMinutes = Math.floor(duration / 60);
    const durationSeconds = duration % 60;
    
    playerTimeElement.textContent = 
        `${currentMinutes.toString().padStart(2, '0')}:${currentSeconds.toString().padStart(2, '0')} / ${durationMinutes.toString().padStart(2, '0')}:${durationSeconds.toString().padStart(2, '0')}`;
}

// تهيئة مشغل الصوت
document.addEventListener('DOMContentLoaded', function() {
    // زر التشغيل/الإيقاف المؤقت
    const playPauseBtn = document.getElementById('playPauseBtn');
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', function() {
            if (currentAudio) {
                if (isPlaying) {
                    currentAudio.pause();
                    this.innerHTML = '<i class="fas fa-play"></i>';
                } else {
                    currentAudio.play();
                    this.innerHTML = '<i class="fas fa-pause"></i>';
                }
                isPlaying = !isPlaying;
            }
        });
    }
    
    // زر الإيقاف
    const stopBtn = document.getElementById('stopBtn');
    if (stopBtn) {
        stopBtn.addEventListener('click', function() {
            if (currentAudio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
                
                if (playPauseBtn) {
                    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                }
                
                isPlaying = false;
            }
        });
    }
    
    // زر الإغلاق
    const closePlayer = document.getElementById('closePlayer');
    if (closePlayer) {
        closePlayer.addEventListener('click', function() {
            if (currentAudio) {
                currentAudio.pause();
            }
            
            const audioPlayer = document.getElementById('audioPlayer');
            if (audioPlayer) {
                audioPlayer.classList.remove('active');
            }
            
            isPlaying = false;
        });
    }
});