document.addEventListener('DOMContentLoaded', () => {

    const btnYes = document.getElementById('btnYes');
    const btnNo = document.getElementById('btnNo');

    if (btnNo && btnYes) {
        let yesScale = 1;
        let noClicks = 10;

        const noTexts = [
            "Are you sure? 🥺",
            "Think again! 💔",
            "Wrong button! 😔",
            "Please accept this gift! 🎁",
            "Just click YES already! 🥰"
        ];

function disableYes() {
    btnYes.classList.add('is-disabled');
    btnYes.setAttribute('aria-disabled', 'true');
}

function enableYes() {
    btnYes.classList.remove('is-disabled');
    btnYes.removeAttribute('aria-disabled');
}

disableYes(); // Yes is locked until No is selected

// YES: only works once it has been unlocked
btnYes.addEventListener('click', (e) => {
    if (btnYes.classList.contains('is-disabled')) {
        e.preventDefault();
        return;
    }
    disableYes(); // blocks double-clicks while navigating to gift.html
});

// If the user comes back with the browser's Back button, lock Yes again
window.addEventListener('pageshow', disableYes);

        btnNo.addEventListener('mouseover', moveNoButton);
        btnNo.addEventListener('click', (e) => {
            e.preventDefault();
            moveNoButton();
        });

        function moveNoButton() {
            enableYes(); // No was selected, so Yes is clickable again

            noClicks++;
            btnNo.innerText = noTexts[noClicks % noTexts.length];

            const card = document.querySelector('.card');
            if (card) {
                btnNo.style.position = 'absolute';
                const maxX = card.clientWidth - btnNo.offsetWidth - 70;
                const maxY = card.clientHeight - btnNo.offsetHeight - 150;

                btnNo.style.left = Math.max(20, Math.random() * maxX) + 'px';
                btnNo.style.top = Math.max(10, Math.random() * maxY) + 'px';
            }

            yesScale += 0.3;
            btnYes.style.transform = `scale(${yesScale})`;
            btnYes.style.zIndex = "10";
            btnNo.style.zIndex = "1000";
        }
    }
});

(() => {
    const canvas = document.getElementById('bgTunnel');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const RINGS = 16;
    const SPOKES = 12;
    const SPEED = 0.00003; // lower = slower
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w, h, cx, cy;

    function resize() {
        const dpr = window.devicePixelRatio || 1;
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        cx = w / 2;
        cy = h * 0.5; // vanishing point / horizon height
    }
    resize();
    window.addEventListener('resize', resize);

    function roundRect(x, y, width, height, r) {
        r = Math.min(r, width / 2, height / 2);
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + width, y, x + width, y + height, r);
        ctx.arcTo(x + width, y + height, x, y + height, r);
        ctx.arcTo(x, y + height, x, y, r);
        ctx.arcTo(x, y, x + width, y, r);
        ctx.closePath();
    }

    function draw(time) {
        const SIDE_SPOKES = 4;          // lines per side
        const SPREAD = Math.PI / 6;     // how far they fan out (45° up and down)
        ctx.clearRect(0, 0, w, h);

        const maxW = w * 1.2;
        const maxH = h * 1.2;

        // Radial spokes from the vanishing point
        ctx.lineWidth = 1;
        for (const side of [1, -1]) {                 // 1 = right, -1 = left
        for (let i = 0; i < SIDE_SPOKES; i++) {
        const t = i / (SIDE_SPOKES - 1);       // 0 → 1
        const a = -SPREAD + t * SPREAD * 6;    // angle above/below the horizon
        const x = cx + Math.cos(a) * w * side;
        const y = cy + Math.sin(a) * w;
            const g = ctx.createLinearGradient(cx, cy, x, y);
            g.addColorStop(0, 'rgba(255, 71, 126, 0)');
            g.addColorStop(0.5, 'rgba(255, 71, 126, 0.12)');
            g.addColorStop(1, 'rgba(255, 71, 126, 0)');
            ctx.strokeStyle = g;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x, y);
            ctx.stroke();
        }
        }
        // Rings flying toward the viewer
        const offset = (time * SPEED) % 1;
        for (let i = 0; i < RINGS; i++) {
            const t = (i / RINGS + offset) % 1;   // 0 = far, 1 = near
            const scale = Math.pow(t, 3);         // perspective feel
            const rw = maxW * scale;
            const rh = maxH * scale;
            const alpha = Math.sin(t * Math.PI) * 0.55;

            ctx.strokeStyle = `rgba(255, 120, 190, ${alpha})`;
            ctx.lineWidth = 1 + scale * 3;
            roundRect(cx - rw / 2, cy - rh / 2, rw, rh, 40 * scale);
            ctx.stroke();
        }

        // Glowing horizon line
        const hg = ctx.createLinearGradient(0, 0, w, 0);
        hg.addColorStop(0, 'rgba(255, 71, 126, 0)');
        hg.addColorStop(0.5, 'rgba(255, 160, 210, 0.9)');
        hg.addColorStop(1, 'rgba(255, 71, 126, 0)');
        ctx.fillStyle = hg;
        ctx.fillRect(0, cy - 1, w, 2);

        // Soft glow around the vanishing point
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.45);
        glow.addColorStop(0, 'rgba(255, 71, 126, 0.35)');
        glow.addColorStop(0.4, 'rgba(120, 60, 220, 0.12)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        if (!reduceMotion) requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
})();