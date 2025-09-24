document.addEventListener("DOMContentLoaded", function() {
    const container = document.getElementById('heart-container');
    const totalWords = 100; // จำนวนคำที่ต้องการ
    const scale = 20; // ปรับขนาดของหัวใจ

    function createHeart() {
        for (let i = 0; i < totalWords; i++) {
            const t = (i / totalWords) * 2 * Math.PI;

            // คำนวณพิกัด X และ Y จากสมการหัวใจ
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);

            const word = document.createElement('span');
            word.textContent = 'I Love You';
            word.className = 'heart-word';
            word.style.left = `${(x * scale) + 200}px`; // +200 เพื่อจัดกึ่งกลาง
            word.style.top = `${(-y * scale) + 200}px`; // +200 เพื่อจัดกึ่งกลาง
            word.style.transform = `rotate(${t * 180 / Math.PI}deg)`;
            word.style.animationDelay = `${(totalWords - i) * 1}s`;

            container.appendChild(word);
        }
    }

    createHeart();
});