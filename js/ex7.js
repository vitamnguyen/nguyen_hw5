// function that asks the user for two integers and shows the sum
const sumTwoIntegers = () => {

    // get the div where the result will show up
    const content = document.getElementById("content");

    // ask the user for two numbers
    const a = prompt("Enter first integer:");
    const b = prompt("Enter second integer:");

    // convert the inputs from strings to integers
    const numA = parseInt(a);
    const numB = parseInt(b);

    // check if either input is not a number
    if (isNaN(numA) || isNaN(numB)) {

        // show an error message in red and bold
        content.innerHTML = `
            <span style="color:red; font-weight:bold;">
                Error! Invalid input: "${a}" and "${b}"
            </span>
        `;
        return; // stop the function here
    }

    // add the two numbers
    const sum = numA + numB;

    // show the result on the page
    content.innerHTML = `
        <p>The sum of 
        <span style="color:red; font-weight:bold;">${numA}</span> and 
        <span style="color:red; font-weight:bold;">${numB}</span> is 
        <span style="color:red; font-weight:bold;">${sum}</span></p>
    `;
};

// run the function
sumTwoIntegers();