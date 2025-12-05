const puzzle = document.querySelector(".puzzle");
const pieces = document.querySelectorAll(".piece");
const imageUpload = document.getElementById("imageUpload");

let draggedPiece = null;
let uploadedImage = null;

imageUpload.addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    uploadedImage = event.target.result;
    splitImageIntoPieces(uploadedImage);
  };
  reader.readAsDataURL(file);
});

function splitImageIntoPieces(imageSrc) {
  const img = new Image();
  img.onload = function () {
    const pieceSize = 100;
    const allPieces = document.querySelectorAll(".piece");

    allPieces.forEach((piece) => {
      const index = parseInt(piece.getAttribute("data-index"));
      const row = Math.floor(index / 3);
      const col = index % 3;

      piece.style.backgroundImage = `url(${imageSrc})`;
      piece.style.backgroundSize = `${pieceSize * 3}px ${pieceSize * 3}px`;
      piece.style.backgroundPosition = `-${col * pieceSize}px -${
        row * pieceSize
      }px`;
      piece.textContent = "";
    });

    shufflePuzzle();
  };
  img.src = imageSrc;
}

function resetPuzzle() {
  uploadedImage = null;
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
  checkWin();
}

function checkWin() {
  const currentPieces = [...puzzle.children];
  const isWin = currentPieces.every((piece, index) => {
    const pieceIndex = parseInt(piece.getAttribute("data-index"));
    return pieceIndex === index;
  });

  if (isWin) {
    setTimeout(() => {
      showWinModal();
    }, 300);
  }
}

function showWinModal() {
  const modal = document.getElementById("winModal");
  modal.classList.add("show");
}

function closeWinModal() {
  const modal = document.getElementById("winModal");
  modal.classList.remove("show");
  shufflePuzzle();
}

shufflePuzzle();
