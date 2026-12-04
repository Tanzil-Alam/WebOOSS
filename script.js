const updateClock = () => {
    document.getElementById('clock').textContent = new Date().toLocaleTimeString();
};
setInterval(updateClock, 1000);
updateClock();

const updateDate = () => {
    document.getElementById('Date').textContent = new Date().toLocaleDateString();
};
setInterval(updateDate, 1000);
updateDate();
