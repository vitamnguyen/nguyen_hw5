// Display text for 400 level courses
const displayText400 = () => {
    const items = document.querySelectorAll(".400level");
    items.forEach(item => console.log(item.textContent));
};

displayText400();