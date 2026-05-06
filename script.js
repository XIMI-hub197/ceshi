// 平滑滚动和导航活跃状态
document.addEventListener('DOMContentLoaded', function() {
    // 获取所有导航链接
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // 获取所有section
    const sections = document.querySelectorAll('section[id]');

    // 监听滚动事件
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href').slice(1) === current) {
                link.style.color = 'var(--primary-color)';
            }
        });
    });

    // 添加点击动画
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // 进度条动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressFills = entry.target.querySelectorAll('.progress-fill');
                progressFills.forEach(fill => {
                    const width = fill.style.width;
                    fill.style.width = '0';
                    setTimeout(() => {
                        fill.style.width = width;
                    }, 100);
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }

    // 卡片悬停效果增强
    const cards = document.querySelectorAll('.about-card, .project-card, .contact-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.opacity = '1';
        });
        card.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
        });
    });

    // 响应式菜单处理（可选）
    handleResponsiveMenu();
});

// 处理响应式菜单
function handleResponsiveMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (!navMenu) return;

    // 检查屏幕宽度
    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            // 可以在这里添加移动菜单逻辑
        }
    }

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
}

// 预加载优化
window.addEventListener('load', function() {
    // 添加加载完成的类
    document.body.classList.add('loaded');
});

// 页面性能监测（可选）
if (window.performance && window.performance.timing) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log('页面加载时间: ' + pageLoadTime + 'ms');
        }, 0);
    });
}
