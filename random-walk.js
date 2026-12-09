(function () {
    const banner = document.getElementById('hero-banner');
    const canvas = document.getElementById('walk-canvas');
    if (!banner || !canvas) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let walks = [];
    let animId = null;

    function createWalk(startX, startY, isHighlight = false) {
        return {
            points: [{ x: startX, y: startY }],
            isHighlight,
            color: isHighlight
                ? 'rgba(244, 63, 94, 0.92)'
                : Math.random() > 0.35
                    ? 'rgba(255, 255, 255, 0.2)'
                    : 'rgba(248, 113, 113, 0.26)',
            width: isHighlight ? 2.2 : 1.15,
            done: false
        };
    }

    function setupCanvas() {
        const dpr = window.devicePixelRatio || 1;
        width = banner.clientWidth;
        height = banner.clientHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initWalks() {
        if (animId) {
            cancelAnimationFrame(animId);
            animId = null;
        }

        setupCanvas();
        ctx.clearRect(0, 0, width, height);
        walks = [];
        const midY = height / 2;

        for (let i = 0; i < 11; i++) {
            walks.push(createWalk(0, midY, false));
        }
        walks.push(createWalk(0, midY, true));

        animate();
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        const stepsPerFrame = 3;
        const stepX = 4;
        const stepY = 5;
        const margin = 12;
        let anyActive = false;

        for (const walk of walks) {
            for (let s = 0; s < stepsPerFrame; s++) {
                if (!walk.done) {
                    anyActive = true;
                    const last = walk.points[walk.points.length - 1];
                    const nextX = last.x + stepX;
                    const delta = Math.random() < 0.5 ? -stepY : stepY;
                    let nextY = last.y + delta;

                    if (nextY < margin) nextY = margin + stepY;
                    if (nextY > height - margin) nextY = height - margin - stepY;

                    walk.points.push({ x: nextX, y: nextY });
                    if (nextX >= width) {
                        walk.done = true;
                        break;
                    }
                }
            }

            ctx.beginPath();
            ctx.moveTo(walk.points[0].x, walk.points[0].y);
            for (let i = 1; i < walk.points.length; i++) {
                ctx.lineTo(walk.points[i].x, walk.points[i].y);
            }
            ctx.strokeStyle = walk.color;
            ctx.lineWidth = walk.width;
            ctx.stroke();

            const tip = walk.points[walk.points.length - 1];
            if (walk.isHighlight || !walk.done) {
                ctx.beginPath();
                ctx.arc(tip.x, tip.y, walk.isHighlight ? 3.2 : 1.8, 0, Math.PI * 2);
                ctx.fillStyle = walk.isHighlight ? '#ffffff' : 'rgba(255, 255, 255, 0.55)';
                ctx.fill();
            }
        }

        if (anyActive) {
            animId = requestAnimationFrame(animate);
        } else {
            animId = null;
        }
    }

    banner.addEventListener('click', initWalks);

    let lastWidth = banner.clientWidth;
    window.addEventListener('resize', () => {
        if (banner.clientWidth !== lastWidth) {
            lastWidth = banner.clientWidth;
            initWalks();
        }
    });

    initWalks();
})();