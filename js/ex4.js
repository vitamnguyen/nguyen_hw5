const addCOBLink = () => {
    const list = document.getElementById("links");

    const newItem = document.createElement("li");
    const newLink = document.createElement("a");

    newLink.href = "https://www.csulb.edu/college-of-business";
    newLink.textContent = "College of Business";

    newItem.appendChild(newLink);

    // Insert between CSULB and IS
    const isItem = document.getElementById("is");
    list.insertBefore(newItem, isItem);
};

addCOBLink();