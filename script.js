

const shapePile = document.getElementById("shape-pile");

const shapeTypes = ["circle", "square", "triangle"];
const piecesPerShape = 4;

function generateShape() {
    
    let index = 0;

    for (let type of shapeTypes) {
        for (let i = 0; i < piecesPerShape; i++) {
            const piece = document.createElement("div");
            piece.classList.add("shape", type);
            piece.dataset.shape = type;

            piece.style.left = (index % 4) * 65 + 10 + "px";
            piece.style.top = Math.floor(index / 4) * 75 + 20 + "px";

            shapePile.appendChild(piece);

            index++;
        }
    }
}

generateShape();