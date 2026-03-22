document.querySelectorAll('.hover-trigger').forEach(trigger => {
    const tooltip = trigger.closest('li').querySelector('.tooltip');

    if (!tooltip) return;

    trigger.addEventListener('mouseenter', () => {
        tooltip.classList.add('block');
        tooltip.classList.remove('hidden');
    });

    trigger.addEventListener('mouseleave', () => {
        tooltip.classList.remove('block');
        tooltip.classList.add('hidden');
    });
});