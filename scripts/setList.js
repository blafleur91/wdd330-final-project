import utils from "./utils.mjs";
import { getLegoSets } from "./rebrickableApi.mjs";
import cardCreation from "./cardCreation.mjs";

const utilities = new utils();
utilities.init();

const container = document.getElementById("card-container");
const modal = document.getElementById("setModal");
let setData;
let cardCreator;

async function init() {
    setData = await getLegoSets();
    cardCreator = new cardCreation(setData.results, container, modal);

    updateButtons();

    cardCreator.renderCards();
}



const prev = document.getElementById("prev");
const next = document.getElementById("next");

function updateButtons() {
    prev.disabled = !setData.previous;
    next.disabled = !setData.next; 
}

next.addEventListener("click", () => {
    changePage(setData.next);
});

prev.addEventListener("click", () => {
    changePage(setData.previous);
});

async function changePage(url) {
    if (url) {
        setData = await getLegoSets(url);
        cardCreator.updateData(setData);

        updateButtons();

        container.innerHTML = "";
        cardCreator.renderCards();
    }
}

init();