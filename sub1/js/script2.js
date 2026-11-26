const historyItems = document.querySelectorAll(
    '.history ul > li'
);

const historyObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                historyItems.forEach((item) => {
                    item.classList.remove('active');
                });

                entry.target.classList.add('active');
            }
        });
    },
    {
        root: null,

        /* 화면 가운데 약 10% 구간을 감지 */
        rootMargin: '-45% 0px -45% 0px',

        threshold: 0
    }
);

historyItems.forEach((item) => {
    historyObserver.observe(item);
});