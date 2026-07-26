const cards = document.querySelectorAll(".draggable")
const dropZones = document.querySelectorAll(".dropzone")
const itemList = document.getElementById("itemList")
const resetButton = document.getElementById("resetButton")

let draggedCard = null

const originalCards = [...cards]

// Drag events
cards.forEach((card) => {
    card.addEventListener("dragstart", () => {
        draggedCard = card
        card.classList.add("dragging")
    })

    card.addEventListener("dragend", () => {
        card.classList.remove("dragging")
        draggedCard = null
    })
})

// Add itemList as a drop area
const allDropAreas = [...dropZones, itemList]

allDropAreas.forEach((area) => {
    area.addEventListener("dragover", (e) => {
        e.preventDefault()
    })

    area.addEventListener("dragenter", (e) => {
        e.preventDefault()
        area.classList.add("over")
    })

    area.addEventListener("dragleave", () => {
        area.classList.remove("over")
    })

    area.addEventListener("drop", (e) => {
        e.preventDefault()

        if (draggedCard) {
            area.appendChild(draggedCard)
            area.classList.remove("over")
        }
    })
})

// Reset button
resetButton.addEventListener("click", () => {
    originalCards.forEach((card) => {
        itemList.appendChild(card)
    })
})