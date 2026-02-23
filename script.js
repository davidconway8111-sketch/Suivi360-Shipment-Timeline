const steps = [
    document.getElementById('step1'),
    document.getElementById('step2'),
    document.getElementById('step3'),
    document.getElementById('step4')
];

const startBtn = document.getElementById('startBtn');
const speedInput = document.getElementById('speed');

startBtn.addEventListener('click', () => {
    let index = 0;
    const speed = parseInt(speedInput.value) || 1000;

    function animateStep() {
        if (index > 0) steps[index - 1].classList.remove('active');
        if (index < steps.length) {
            steps[index].classList.add('active');
            index++;
            setTimeout(animateStep, speed);
        }
    }

    animateStep();
});