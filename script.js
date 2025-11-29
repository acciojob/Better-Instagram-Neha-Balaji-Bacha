//your code here
const items = document.querySelectorAll(".item");
let dragItem = null;
items.forEach(item => {
    item.addEventListener("dragstart", function () {
        dragItem = this;
    });

    item.addEventListener("dragover", function (e) {
        e.preventDefault(); 
    });

    item.addEventListener("drop", function () {
        if (dragItem !== this) {
            // swap background images
            const temp = dragItem.style.backgroundImage;
            dragItem.style.backgroundImage = this.style.backgroundImage;
            this.style.backgroundImage = temp;
        }
    });
});
