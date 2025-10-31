// スムーズスクロール
document.querySelectorAll('a[href^="3"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollINtoView({

        });
    });
});

//ＡＯＳ　初期化
AOS.init ({
    duration: 1000,
    once: true
});

