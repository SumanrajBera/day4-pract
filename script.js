const canvas = document.querySelector("canvas")
const ctx = canvas.getContext("2d")
let particlesArr = null;

canvas.width = innerWidth;
canvas.height = innerHeight;

const mouse = {
    x: null,
    y: null,
    radius: 200
}


class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 3;
        this.density = Math.random() * 30 + 5;
        this.baseX = x;
        this.baseY = y;
    }

    draw() {
        ctx.fillStyle = "red";
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false)
        ctx.fill()
        ctx.closePath()
    }

    update() {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;

        let dist = Math.sqrt(dx * dx + dy * dy) 

        let forcedX = dx / dist
        let forcedY = dy / dist

        let force = (mouse.radius - dist) / mouse.radius
        let directX = force * forcedX * this.density;
        let directY = force * forcedY * this.density

        if (dist < mouse.radius && mouse.x != null) {
            this.x += directX
            this.y += directY
        } else {
            if (this.x !== this.baseX) {
                let dx = this.x - this.baseX;
                this.x -= dx / 100
            }

            if (this.y !== this.baseY) {
                let dy = this.y - this.baseY;
                this.y -= dy / 100
            }
        }
    }
}

function init() {
    particlesArr = [];

    // Particles

    for (let i = 0; i < 1000; i++) {
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        particlesArr.push(new Particle(x, y))
    }

}

init()

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    for (let i = 0; i < particlesArr.length; i++) {
        particlesArr[i].draw()
        particlesArr[i].update()
    }

    requestAnimationFrame(animate)
}

animate()

canvas.onmousemove = (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
}

canvas.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
})

window.onresize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}