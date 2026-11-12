import { makeCard } from './card.js'

export function makeCards(cardsData) {
    //takes in competanciesList data and maps over to return a list of cards for each competancy
    console.log(cardsData, "competanciesList")
    const cardsArray = cardsData.map(cardData =>`<div>${cardData.title}</div>`).join("");
    console.log(cardsArray, "cardsArray")
    let cardsContainer = document.createElement("div");
    cardsContainer.innerHTML = cardsArray;
    return cardsContainer;
}