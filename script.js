const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

const shapePile = document.getElementById("shape-pile");
const dropZones = document.querySelectorAll(".drop-zone");
const completionMessage = document.getElementById("completion-message");
const restartBtn = document.getElementById("restart-btn");

const shapeTypes = ["circle", "square", "triangle"];
const piecesPerShape = 4;

const totalPieces = shapeTypes.length * piecesPerShape;

const completeSound = new Audio("sounds/complete.mp3");
completeSound.volume = 0.5;

const dropSound = new Audio("sounds/drop.mp3");
dropSound.volume = 0.2;


let sortedPieces = 0;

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

            //Add the shape to the pile
            shapePile.appendChild(piece);

            //Make the shape draggable
            enableDragging(piece);
            
        }
    }
}

function enableDragging(piece) {

    let activePointer = null;
    let startX;
    let startY;
    let originalRotation;

    //Pick up the shapes
    piece.addEventListener("pointerdown", function(event) {

        if (piece.classList.contains("sorted")) return;
        if (activePointer !== null) return;
        if (event.button !== 0) return;

        activePointer = event.pointerId;

        startX = event.clientX;
        startY = event.clientY;

        originalRotation = piece.style.transform;

        piece.classList.add("dragging");

        piece.setPointerCapture(event.pointerId);
    });

    //Move the shape
    piece.addEventListener("pointermove", function(event) {

        if (event.pointerId !== activePointer) return;

        const moveX = event.clientX - startX;
        const moveY = event.clientY - startY;

        piece.style.transform = `translate(${moveX}px, ${moveY}px) ${originalRotation}`;
    });

    //Release the shape
    piece.addEventListener("pointerup", function(event){

        if (event.pointerId !== activePointer) return;

        activePointer = null;

        piece.classList.remove("dragging");

        let matched = false;

        for (let zone of dropZones) {
            const rect = zone.getBoundingClientRect();

            const insideZone = 
                event.clientX >= rect.left &&
                event.clientX <= rect.right &&
                event.clientY >= rect.top &&
                event.clientY <= rect.bottom;

            if (insideZone && piece.dataset.shape === zone.dataset.shape) {
                zone.appendChild(piece);

                piece.classList.add("sorted");

                piece.style.left = "";
                piece.style.top = "";
                piece.style.transform = "none";

                matched = true;

                //play drop sound
                dropSound.currentTime = 0;
                dropSound.play().catch(error => console.log(error));

                //update progress
                sortedPieces++;
                updateProgress();
                checkCompletion();

                break;
            }
        }

        //Return to original position if incorrect
        if (!matched) {
            piece.style.transform = originalRotation;
        }
    });

    //Handle interrrupted touch gestures
    piece.addEventListener("pointercancel", function(event) {

        if (event.pointerId !== activePointer) return;

        activePointer = null;

        piece.classList.remove("dragging");
        piece.style.transform = originalRotation;
    });
}

function updateProgress() {

    const percentage = (sortedPieces/totalPieces) * 100;

    progressText.textContent = `${sortedPieces} / ${totalPieces} sorted`;
    progressFill.style.width = `${percentage}%`;
}

function restartGame() {
    //remove all pieces
    const sortedShapes = document.querySelectorAll(".shape.sorted");
    sortedShapes.forEach(function(piece) {
        piece.remove();
    });
    
    //hide completion message
    completionMessage.hidden = true;

    //stop and reset audio
    completeSound.pause();
    completeSound.currentTime = 0;

    //reset counter
    sortedPieces = 0;

    //update Progress
    updateProgress();

    //generate new shapes
    generateShape();
}

function checkCompletion() {
    if (sortedPieces === totalPieces) {
        completionMessage.hidden = false;
        completeSound.currentTime = 0;

        completeSound.play().catch(function(error) {
            console.log("Unable to play sound:", error);
        });
    }
}

restartBtn.addEventListener("click", restartGame);

generateShape();
updateProgress();
