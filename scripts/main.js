import utils from './utils.mjs';
import cardCreation from './cardCreation.mjs';
import { getLegoSets } from './rebrickableApi.mjs';

const utilities = new utils();
utilities.init();

const starWarsUrl = "https://rebrickable.com/api/v3/lego/sets/?theme_id=158&page_size=100"; 

const container = document.getElementById("card-container");
const modal = document.getElementById("setModal");

const data = await getLegoSets(starWarsUrl);
// console.log(data);

let randomSets = [...data.results];

// This is the Fisher-Yates shuffle. apparently very effective at shuffling things.

for (let i = randomSets.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [randomSets[i], randomSets[j]] = [randomSets[j], randomSets[i]];
}

const shuffledData = randomSets.slice(0, 4);

const cardCreator = new cardCreation(shuffledData, container, modal);
cardCreator.renderCards();