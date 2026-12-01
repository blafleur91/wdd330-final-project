import utils from "./utils.mjs";

const utilities = new utils();
utilities.init();

async function getLegoSets() {
    const response = await fetch();

    const data = await response.json();

    console.log(data);
}

getLegoSets();