const trapScreen = document.getElementById('screen-trap');
const hackScreen = document.getElementById('screen-hack');
const revealScreen = document.getElementById('screen-reveal');

const triggerHacks = document.querySelectorAll('.trigger-hack');
const hackerText = document.getElementById('hacker-text');
const ransomBox = document.getElementById('ransom-box');
const btnRansom = document.getElementById('btn-ransom'); 
const timerDisplay = document.getElementById('countdown-timer');

const audio = document.getElementById('myAudio');
const alarmAudio = document.getElementById('alarmAudio');

let isHacked = false; 
let countdownInterval;

const hackLines = [
    "DÒNG LỆNH CẢNH BÁO!!!",
    "[System]: Đang phân tích thiết bị...",
    "[Hacker]: Hệ điều hành iOS đã bị xâm nhập.",
    "[Hacker]: Đang bẻ khóa iCloud...",
    "Quét dữ liệu: Thư_mục_Ky_Niem.zip [100%]",
    "Đang tiến hành mã hóa dữ liệu...",
    "CẢNH BÁO: PHÁT HIỆN DẤU HIỆU BỎ TRỐN!"
];

let lineIndex = 0;

// Hiệu ứng gõ chữ
function typeWriter() {
    if (lineIndex < hackLines.length) {
        hackerText.innerHTML += hackLines[lineIndex] + "<br><br>";
        lineIndex++;
        setTimeout(typeWriter, 800); 
    } else {
        // Gõ xong -> Hiện bảng đe dọa đếm ngược
        setTimeout(() => {
            ransomBox.style.display = "block";
            ransomBox.scrollIntoView({behavior: "smooth"});
            startCountdown(); // Bắt đầu đếm ngược
        }, 1000);
    }
}

// Logic đếm ngược cực căng
function startCountdown() {
    let timeLeft = 10.00; // 10 giây
    countdownInterval = setInterval(() => {
        timeLeft -= 0.01;
        if (timeLeft <= 0) {
            timeLeft = 0.00;
            clearInterval(countdownInterval);
            // Hết giờ cứ nhấp nháy số 0 cho rén
            timerDisplay.classList.add('blink-red'); 
        }
        timerDisplay.innerText = timeLeft.toFixed(2); // Hiện số thập phân chạy siêu nhanh
    }, 10); // Lặp mỗi 10 mili-giây
}

function trapIphone() {
    isHacked = true;
    for (let i = 0; i < 20; i++) {
        history.pushState(null, document.title, location.href);
    }
    window.addEventListener("popstate", function () {
        if (isHacked) {
            history.pushState(null, document.title, location.href);
        }
    });
}

document.addEventListener('contextmenu', event => event.preventDefault());

// KÍCH HOẠT BẪY
triggerHacks.forEach(trigger => {
    trigger.addEventListener('click', () => {
        trapIphone();

        trapScreen.classList.remove('active');
        hackScreen.classList.add('active');
        document.body.style.backgroundColor = "#000";
        
        alarmAudio.play(); 
        setTimeout(typeWriter, 500); 
    });
});

// BẤM NÚT LỘ DIỆN CHÚC MỪNG
btnRansom.addEventListener('click', () => {
    isHacked = false; 
    clearInterval(countdownInterval); // Dừng đếm ngược

    alarmAudio.pause();
    alarmAudio.currentTime = 0; 
    audio.play();

    hackScreen.classList.remove('active');
    revealScreen.classList.add('active');

    document.body.style.backgroundColor = "#ff9a9e";

    let duration = 6 * 1000;
    let animationEnd = Date.now() + duration;
    let defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    let interval = setInterval(function() {
        let timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
            return clearInterval(interval);
        }
        let particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
});