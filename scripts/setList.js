import utils from "./utils.mjs";
import { getLegoSets } from "./rebrickableApi.mjs";
import cardCreation from "./cardCreation.mjs";

const utilities = new utils();
utilities.init();

const container = document.getElementById("card-container");
const modal = document.getElementById("setModal");

async function init() {
    const setData = await getLegoSets();

    const cardCreator = new cardCreation(setData, container, modal);
    cardCreator.renderCards();
}

init();