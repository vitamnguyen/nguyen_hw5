// array that holds the dictionary words and definitions
const words = [
    {
        term: "Procrastination",
        definition: "Avoidance of doing a task that needs to be accomplished"
    },
    {
        term: "Tautology",
        definition: "logical argument constructed in such a way that it is logically irrefutable"
    },
    {
        term: "Oxymoron",
        definition: "figure of speech that juxtaposes elements that appear to be contradictory"
    }
];

// function to build the dictionary list
const buildDictionary = () => {

    // get the div where the dictionary will go
    const content = document.getElementById("content");

    // create a <dl> element (definition list)
    const dl = document.createElement("dl");

    // loop through each word in the array
    words.forEach(item => {

        // create <dt> for the term
        const dt = document.createElement("dt");

        // make the term bold using <strong>
        const strong = document.createElement("strong");
        strong.textContent = item.term;

        // put the bold term inside <dt>
        dt.appendChild(strong);

        // create <dd> for the definition
        const dd = document.createElement("dd");
        dd.textContent = item.definition;

        // add both to the <dl>
        dl.appendChild(dt);
        dl.appendChild(dd);
    });

    // add the whole dictionary to the page
    content.appendChild(dl);
};

// run the function
buildDictionary();