export function makeCard(cardData) {
    console.log(cardData, "cardData")
    return `
        <div class="card">${cardData.title}</div>
    `;
}