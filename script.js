document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    const movingDot = document.querySelector('.moving-dot');
    const title = document.querySelector('.main-title');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.background = '#e74c3c';
            this.style.transform = 'scale(1.1)';
            
            setTimeout(() => {
                this.style.background = '#3498db';
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    title.addEventListener('click', function() {
        this.style.color = '#e74c3c';
        this.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            this.style.color = '#2c3e50';
            this.style.transform = 'scale(1)';
        }, 300);
    });
    
    movingDot.addEventListener('click', function() {
        this.style.animation = 'none';
        this.offsetHeight;
        this.style.animation = 'spin 1s linear';
        
        setTimeout(() => {
            this.style.animation = 'slide 2s ease-in-out infinite alternate';
        }, 1000);
    });
    
    setInterval(() => {
        if (Math.random() < 0.3) {
            movingDot.style.background = '#' + Math.floor(Math.random()*16777215).toString(16);
        }
    }, 2000);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            from { transform: rotate(0deg) scale(1); }
            to { transform: rotate(360deg) scale(1.5); }
        }
    `;
    document.head.appendChild(style);
});