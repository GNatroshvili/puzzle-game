const puzzle = document.querySelector(".puzzle");
const pieces = document.querySelectorAll(".piece");
const imageUpload = document.getElementById("imageUpload");

let draggedPiece = null;
let uploadedImages = [];

imageUpload.addEventListener("change", function (e) {
  const files = Array.from(e.target.files);

  if (files.length === 0) return;

  files.forEach((file, fileIndex) => {
    if (fileIndex >= 9) return;

    const reader = new FileReader();
    reader.onload = function (event) {
      const imageIndex = uploadedImages.length;
      if (imageIndex < 9) {
        uploadedImages.push(event.target.result);
        applyImageToPiece(imageIndex, event.target.result);
      }
    };
    reader.readAsDataURL(file);
  });
});

function applyImageToPiece(pieceIndex, imageSrc) {
  const piece = document.querySelector(`.piece[data-index="${pieceIndex}"]`);

  if (piece) {
    piece.style.backgroundImage = `url(${imageSrc})`;
    piece.style.backgroundSize = "cover";
    piece.style.backgroundPosition = "center";
    piece.textContent = "";
  }
}

function resetPuzzle() {
  uploadedImages = [];
  const allPieces = document.querySelectorAll(".piece");
  allPieces.forEach((piece, index) => {
    piece.style.backgroundImage = "";
    piece.textContent = index + 1;
  });
  imageUpload.value = "";
}

pieces.forEach((piece) => {
  piece.addEventListener("dragstart", handleDragStart);
  piece.addEventListener("dragend", handleDragEnd);
  piece.addEventListener("dragover", handleDragOver);
  piece.addEventListener("dragenter", handleDragEnter);
  piece.addEventListener("dragleave", handleDragLeave);
  piece.addEventListener("drop", handleDrop);
});

function handleDragStart(e) {
  draggedPiece = this;
  this.classList.add("dragging");
  e.dataTransfer.effectAllowed = "move";
}

function handleDragEnd(e) {
  this.classList.remove("dragging");
  pieces.forEach((piece) => piece.classList.remove("drag-over"));
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
}

function handleDragEnter(e) {
  e.preventDefault();
  if (this !== draggedPiece) {
    this.classList.add("drag-over");
  }
}

function handleDragLeave(e) {
  this.classList.remove("drag-over");
}

function handleDrop(e) {
  e.preventDefault();
  if (this !== draggedPiece) {
    const temp = document.createElement("div");
    puzzle.insertBefore(temp, draggedPiece);
    puzzle.insertBefore(draggedPiece, this);
    puzzle.insertBefore(this, temp);
    puzzle.removeChild(temp);

    checkWin();
  }
  this.classList.remove("drag-over");
}

function shufflePuzzle() {
  const piecesArray = [...puzzle.children];

  for (let i = piecesArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    puzzle.appendChild(piecesArray[j]);
    piecesArray.splice(j, 1);
  }
  puzzle.appendChild(piecesArray[0]);
}

function previewPuzzle() {
  const allPieces = [...puzzle.querySelectorAll(".piece")];

  allPieces.sort((a, b) => {
    return (
      parseInt(a.getAttribute("data-index")) -
      parseInt(b.getAttribute("data-index"))
    );
  });

  allPieces.forEach((piece) => {
    puzzle.appendChild(piece);
  });
}

function checkWin() {
  const currentPieces = [...puzzle.children];
  const isWin = currentPieces.every((piece, index) => {
    return parseInt(piece.textContent) === index + 1;
  });

  if (isWin) {
    setTimeout(() => {
      alert("Congratulations You solved the puzzle");
    }, 100);
  }
}

shufflePuzzle();
