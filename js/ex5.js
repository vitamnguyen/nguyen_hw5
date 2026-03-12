// function to make a table with numbers 1 through 12
const numberTable = () => {

    // get the <div id="content">
    const output = document.getElementById("output");

    // create a table element
    const table = document.createElement("table");

    // loop from 1 to 12
    for (let i = 1; i <= 12; i++) {

        // make a new row
        const row = document.createElement("tr");

        // make a cell for the number
        const cell = document.createElement("td");

        // put the number inside the cell
        cell.textContent = i;

        // if the number is divisible by 4, make it blue
        if (i % 4 === 0) {
            cell.classList.add("blue");
        }

        // add the cell to the row
        row.appendChild(cell);

        // add the row to the table
        table.appendChild(row);
    }

    // finally, add the table to the page
    output.appendChild(table);
};

// run the function
numberTable();