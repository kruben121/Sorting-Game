

const shapePile = document.getElementById("shape-pile");

const shapeTypes = ["circle", "square", "triangle"];
const piecesPerShape = 4;

function generateShape() {

    shapePile.replaceChildren();
    
    const pileWidth = shapePile.clientWidth;
    const pileHeight = shapePile.clientHeight;

    const shapeSize = 55;
    const padding = 15;

    // Maximum available position
    const maxX = pileWidth - shapeSize - padding * 2;
    const maxY = pileHeight - shapeSize - padding *2;


    for (let type of shapeTypes) {
        for (let i = 0; i < piecesPerShape; i++) {

            //Create a shape
            const piece = document.createElement("div");
            piece.classList.add("shape", type);
            piece.dataset.shape = type;

            //Random positions
            const randomX = Math.random() * Math.max(0, maxX) + padding;
            const randomY = Math.random() * Math.max(0, maxY) + padding;

            //Random rotation
            const randomRotation = Math.random() * 90 - 45;

            //Apply position and rotation
            piece.style.left = randomX + "px"
            piece.style.top = randomY + "px";
            piece.style.transform = `rotate(${randomRotation}deg)`;

            shapePile.appendChild(piece);

            
        }
    }
}

generateShape();