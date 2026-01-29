// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    // تحميل السور
    loadSurahs();
    
    // تحميل الأدعية
    loadDuas();
    
    // تهيئة التنقل
    initNavigation();
    
    // تهيئة اختيار القارئ
    initQariSelector();
    
    // بدء التحديثات
    updateRamadanCountdown();
    updatePrayerTimes();
    
    // تحديث كل ثانية
    setInterval(() => {
        updateRamadanCountdown();
        updatePrayerCountdowns();
        updateProgressBar();
    }, 1000);
    
    // إظهار رسالة ترحيبية
    setTimeout(() => {
        showNotification("مرحباً بكم في القرآن الشامل 🌙", "success");
    }, 1000);
});

// تحميل السور
function loadSurahs() {
    const container = document.getElementById('surahContainer');
    if (!container) return;
    
    const currentQari = document.querySelector('.qari-btn.active')?.dataset.qari || 'abdulbasit';
    const surahs = currentQari === 'minshawi' ? surahsMinshawi : surahsAbdulbasit;
    
    container.innerHTML = '';
    
    surahs.forEach((surah, index) => {
        setTimeout(() => {
            const surahElement = document.createElement('div');
            surahElement.className = 'surah-card';
            surahElement.innerHTML = `
                <p>${surah.name}</p>
                <button class="play-btn" onclick="playAudio('${surah.audio}', '${surah.name}')">
                    <i class="fas fa-play"></i> تشغيل
                </button>
            `;
            container.appendChild(surahElement);
            
            // تأثير ظهور
            surahElement.style.animation = 'fadeIn 0.5s ease';
        }, index * 50);
    });
}

// تحميل الأدعية
function loadDuas() {
    const container = document.getElementById('duasContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    duas.forEach((dua, index) => {
        const duaElement = document.createElement('div');
        duaElement.className = 'dua-card';
        duaElement.innerHTML = `
            <div class="dua-title">${dua.title}</div>
            <div class="dua-text">${dua.text}</div>
            <div class="dua-reference">${dua.reference}</div>
        `;
        container.appendChild(duaElement);
        
        // تأثير ظهور
        duaElement.style.animation = 'fadeIn 0.5s ease';
    });
}

// تهيئة التنقل
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            // إزالة النشاط من جميع الأزرار
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // إضافة النشاط للزر الحالي
            this.classList.add('active');
            
            // إخفاء جميع الأقسام
            sections.forEach(section => section.classList.remove('active'));
            
            // إظهار القسم المطلوب
            const targetId = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // إعادة تحميل المحتوى إذا لزم
                if (targetId === 'surah-section') {
                    loadSurahs();
                } else if (targetId === 'duas-section') {
                    loadDuas();
                }
            }
            
            // تأثير اهتزاز
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'fadeIn 0.3s ease';
            }, 10);
        });
    });
}

// عرض القسم
function showSection(sectionId) {
    // إخفاء جميع الأقسام
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // إظهار القسم المطلوب
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // تحديث أزرار التنقل
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // إعادة تحميل المحتوى إذا لزم
        if (sectionId === 'surah-section') {
            loadSurahs();
        } else if (sectionId === 'duas-section') {
            loadDuas();
        }
    }
}

// تهيئة اختيار القارئ
function initQariSelector() {
    const qariButtons = document.querySelectorAll('.qari-btn');
    
    qariButtons.forEach(button => {
        button.addEventListener('click', function() {
            qariButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            loadSurahs();
            showNotification(`تم التبديل إلى القارئ ${this.textContent.trim()}`, "info");
        });
    });
}

// عد تنازلي رمضان
function updateRamadanCountdown() {
    const daysElement = document.getElementById('ramadanDays');
    const hoursElement = document.getElementById('ramadanHours');
    const minutesElement = document.getElementById('ramadanMinutes');
    const secondsElement = document.getElementById('ramadanSeconds');
    
    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) return;
    
    // تاريخ رمضان 2024 (10 مارس 2024)
    const ramadanDate = new Date('March 10, 2024 00:00:00');
    const now = new Date();
    const timeDiff = ramadanDate.getTime() - now.getTime();
    
    if (timeDiff > 0) {
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
        
        daysElement.textContent = days.toString().padStart(2, '0');
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        // تأثير عند العد التنازلي
        if (seconds === 0) {
            document.querySelectorAll('.countdown-box').forEach(box => {
                box.classList.add('pulse');
                setTimeout(() => box.classList.remove('pulse'), 500);
            });
        }
        
        // رسائل خاصة عندما يقل الوقت
        if (days === 0 && hours < 24) {
            showNotification("رمضان على الأبواب! استعدوا 🌙", "info", 5000);
        }
    } else {
        // رمضان قد بدأ
        daysElement.textContent = '00';
        hoursElement.textContent = '00';
        minutesElement.textContent = '00';
        secondsElement.textContent = '00';
        
        // تغيير النص
        const title = document.querySelector('#ramadan-section h2');
        if (title) {
            title.innerHTML = '<i class="fas fa-moon"></i> رمضان مبارك 🌙';
        }
    }
}

// أوقات الصلاة
function updatePrayerTimes() {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    // إزالة النشاط من جميع البطاقات
    document.querySelectorAll('.prayer-card').forEach(card => {
        card.classList.remove('active');
    });
    
    // تحديد الصلاة الحالية
    let activePrayer = null;
    for (const [key, time] of Object.entries(prayerTimes)) {
        const [hours, minutes] = time.split(':').map(Number);
        const prayerTime = hours * 60 + minutes;
        
        if (currentTime < prayerTime) {
            activePrayer = key;
            break;
        }
    }
    
    // إذا لم توجد صلاة قادمة، نعرض الفجر التالي
    if (!activePrayer) activePrayer = 'fajr';
    
    // تفعيل البطاقة المناسبة
    const activeCard = document.querySelector(`.prayer-card[data-prayer="${activePrayer}"]`);
    if (activeCard) {
        activeCard.classList.add('active');
    }
}

function updatePrayerCountdowns() {
    const now = new Date();
    const currentTime = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    
    for (const [key, time] of Object.entries(prayerTimes)) {
        const [hours, minutes] = time.split(':').map(Number);
        let prayerTime = hours * 3600 + minutes * 60;
        
        // إذا مضى الوقت، نضيف 24 ساعة
        if (prayerTime <= currentTime) {
            prayerTime += 24 * 3600;
        }
        
        const timeLeft = prayerTime - currentTime;
        const hoursLeft = Math.floor(timeLeft / 3600);
        const minutesLeft = Math.floor((timeLeft % 3600) / 60);
        const secondsLeft = timeLeft % 60;
        
        const countdownElement = document.getElementById(`${key}Countdown`);
        if (countdownElement) {
            countdownElement.textContent = 
                `${hoursLeft.toString().padStart(2, '0')}:${minutesLeft.toString().padStart(2, '0')}:${secondsLeft.toString().padStart(2, '0')}`;
        }
    }
}

// التسبيح
let tasbeehCount = 0;
let currentDhikrIndex = 0;

function incrementTasbeeh() {
    tasbeehCount++;
    const counterElement = document.getElementById('counter');
    if (counterElement) {
        counterElement.textContent = tasbeehCount;
        
        // تأثيرات بصرية
        counterElement.style.transform = 'scale(1.2)';
        counterElement.style.color = '#ff9f43';
        
        setTimeout(() => {
            counterElement.style.transform = 'scale(1)';
            counterElement.style.color = 'var(--gold)';
        }, 200);
    }
    
    // تغيير نص الذكر كل 10 مرات
    if (tasbeehCount % 10 === 0) {
        currentDhikrIndex = (currentDhikrIndex + 1) % dhikrPhrases.length;
        const dhikrText = document.getElementById('dhikrText');
        if (dhikrText) {
            dhikrText.textContent = dhikrPhrases[currentDhikrIndex];
            dhikrText.style.animation = 'fadeIn 0.5s ease';
            
            setTimeout(() => {
                dhikrText.style.animation = '';
            }, 500);
        }
    }
    
    // إشعار عند الوصول إلى 33، 66، 99
    if (tasbeehCount === 33 || tasbeehCount === 66 || tasbeehCount === 99) {
        showNotification(`أكملت ${tasbeehCount} تسبيحة! ✓`, "success");
    }
}

function resetCounter() {
    tasbeehCount = 0;
    const counterElement = document.getElementById('counter');
    const dhikrText = document.getElementById('dhikrText');
    
    if (counterElement) {
        counterElement.textContent = '0';
    }
    
    if (dhikrText) {
        dhikrText.textContent = 'سبحان الله';
    }
    
    showNotification("تم إعادة ضبط عداد التسبيح", "info");
}

// شريط التقدم
function updateProgressBar() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    const progressBar = document.getElementById("progressBar");
    if (progressBar) {
        progressBar.style.width = scrolled + "%";
    }
}

// إظهار الإشعارات
function showNotification(message, type = 'info', duration = 3000) {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #2ecc71, #27ae60)' : 
                    'linear-gradient(135deg, #3498db, #2980b9)'};
        color: white;
        padding: 15px 25px;
        border-radius: 15px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        border-right: 5px solid var(--gold);
        animation: slideIn 0.3s ease, fadeOut 0.3s ease ${duration - 400}ms;
        max-width: 350px;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <div>${message}</div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // إزالة الإشعار بعد المدة
    setTimeout(() => {
        notification.remove();
    }, duration);
}

// إضافة تأثيرات CSS للأنيميشن
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// تفعيل النقر المزدوج للتسبيح السريع
document.addEventListener('dblclick', function(e) {
    if (e.target.closest('#tasbeeh-section')) {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => incrementTasbeeh(), i * 50);
        }
        showNotification("+10 تسبيحات سريعة! ⚡", "success");
    }
});

// إضافة حدث التمرير
window.addEventListener('scroll', updateProgressBar);