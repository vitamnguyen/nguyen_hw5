//Complete the following functions
// Displays all of the body nodes
const bodyNodes = () => {
   const nodes = document.body.childNodes;

   nodes.forEach(node => {
      console.log(node);
   });
};

bodyNodes();