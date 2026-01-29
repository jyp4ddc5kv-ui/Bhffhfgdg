// تأثيرات متقدمة
document.addEventListener('DOMContentLoaded', function() {
    // تأثيرات للعناصر عند الظهور
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // تأثيرات مختلفة حسب نوع العنصر
                if (entry.target.classList.contains('surah-card')) {
                    entry.target.style.animationDelay = '0s';
                    entry.target.style.animation = 'fadeIn 0.5s ease forwards';
                }
                
                if (entry.target.classList.contains('prayer-card')) {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                }
            }
        });
    }, observerOptions);

    // مراقبة جميع العناصر
    document.querySelectorAll('.surah-card, .prayer-card, .countdown-box, .dua-card').forEach(el => {
        observer.observe(el);
    });

    // تأثيرات لمس للهواتف
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartY = e.changedTouches[0].screenY;
    });

    document.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeDistance = touchStartY - touchEndY;
        
        // سواب لأعلى (لتغيير القسم)
        if (swipeDistance > 50) {
            const currentSection = document.querySelector('.content-section.active');
            const sections = document.querySelectorAll('.content-section');
            const navButtons = document.querySelectorAll('.nav-btn');
            
            if (currentSection) {
                let nextIndex = Array.from(sections).indexOf(currentSection) + 1;
                if (nextIndex >= sections.length) nextIndex = 0;
                
                // إخفاء القسم الحالي
                sections.forEach(section => section.classList.remove('active'));
                navButtons.forEach(btn => btn.classList.remove('active'));
                
                // إظهار القسم التالي
                sections[nextIndex].classList.add('active');
                navButtons[nextIndex].classList.add('active');
                
                // إشعار
                const sectionName = navButtons[nextIndex].querySelector('span').textContent;
                showNotification(`انتقلت إلى: ${sectionName}`, "info");
            }
        }
    }

    // تأثيرات للعدادات
    function animateCounter(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.textContent = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // تأثيرات للزر عند النقر
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // تأثيرات للبطاقات عند التحويم
    document.querySelectorAll('.surah-card, .prayer-card, .dua-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });

    // تأثيرات للعداد في قسم التسبيح
    const counterElement = document.getElementById('counter');
    if (counterElement) {
        counterElement.addEventListener('click', function() {
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    }

    // تأثيرات للتنقل بين الأقسام
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            // إضافة تأثير ردة فعل
            this.style.background = 'linear-gradient(135deg, var(--gold), #ff9f43)';
            setTimeout(() => {
                if (!this.classList.contains('active')) {
                    this.style.background = '';
                }
            }, 500);
        });
    });

    // تأثيرات لشهر رمضان
    const ramadanSection = document.getElementById('ramadan-section');
    if (ramadanSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // تأثيرات خاصة لشهر رمضان
                    const countdownBoxes = document.querySelectorAll('.countdown-box');
                    countdownBoxes.forEach((box, index) => {
                        setTimeout(() => {
                            box.classList.add('pulse');
                            setTimeout(() => {
                                box.classList.remove('pulse');
                            }, 1000);
                        }, index * 300);
                    });
                }
            });
        }, { threshold: 0.5 });

        observer.observe(ramadanSection);
    }

    // تأثيرات للصوت
    const audioButtons = document.querySelectorAll('.play-btn, .audio-btn, .ramadan-audio-btn');
    audioButtons.forEach(button => {
        button.addEventListener('click', function() {
            // تأثير صوتي بسيط
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 523.25; // نغم C5
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        });
    });

    // تأثيرات للتحميل
    window.addEventListener('load', function() {
        // إخفاء تأثير التحميل
        const loadingElement = document.createElement('div');
        loadingElement.id = 'loading';
        loadingElement.style.cssText = `
            position: fixed;
            top: 0;
            right: 0;
            width: 100%;
            height: 100%;
            background: var(--primary);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        `;
        
        loadingElement.innerHTML = `
            <div style="text-align: center;">
                <i class="fas fa-star-and-crescent" style="font-size: 4rem; color: var(--gold); margin-bottom: 20px; animation: rotate 2s linear infinite;"></i>
                <p style="color: white; font-size: 1.2rem;">جاري تحميل القرآن الشامل...</p>
            </div>
        `;
        
        document.body.appendChild(loadingElement);
        
        // إخفاء تأثير التحميل بعد 2 ثانية
        setTimeout(() => {
            loadingElement.style.opacity = '0';
            setTimeout(() => {
                loadingElement.remove();
            }, 500);
        }, 2000);
    });

    // تأثيرات للعطلات الإسلامية
    function checkIslamicHolidays() {
        const now = new Date();
        const islamicHolidays = {
            'رمضان': new Date('2024-03-10'),
            'عيد الفطر': new Date('2024-04-10'),
            'عيد الأضحى': new Date('2024-06-16'),
            'المولد النبوي': new Date('2024-09-15')
        };

        for (const [holiday, date] of Object.entries(islamicHolidays)) {
            const timeDiff = date.getTime() - now.getTime();
            const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            
            if (daysDiff >= 0 && daysDiff <= 7) {
                showNotification(`${holiday} بعد ${daysDiff} أيام! 🌙`, "success", 5000);
                break;
            }
        }
    }

    // التحقق من العطلات الإسلامية كل ساعة
    setInterval(checkIslamicHolidays, 3600000);
    checkIslamicHolidays();

    // تأثيرات للطقس (محاكاة)
    function updateWeatherEffect() {
        const now = new Date();
        const hour = now.getHours();
        
        // تغيير الخلفية حسب الوقت
        const body = document.body;
        
        if (hour >= 5 && hour < 12) {
            // الصباح
            body.style.background = 'linear-gradient(135deg, #4a69bd, #1e3799)';
        } else if (hour >= 12 && hour < 17) {
            // الظهيرة
            body.style.background = 'linear-gradient(135deg, #1e3799, #0c2461)';
        } else if (hour >= 17 && hour < 20) {
            // المساء
            body.style.background = 'linear-gradient(135deg, #0c2461, #4a148c)';
        } else {
            // الليل
            body.style.background = 'linear-gradient(135deg, #1a237e, #000428)';
        }
    }

    // تحديث الطقس كل 30 دقيقة
    setInterval(updateWeatherEffect, 1800000);
    updateWeatherEffect();
});