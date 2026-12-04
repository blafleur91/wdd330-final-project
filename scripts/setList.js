import utils from "./utils.mjs";
import { getLegoSets } from "./rebrickableApi.mjs";
import cardCreation from "./cardCreation.mjs";

const utilities = new utils();
utilities.init();

const container = document.getElementById("card-container");
const modal = document.getElementById("setModal");
const apiUrl = "https://rebrickable.com/api/v3/lego/sets/";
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
const select = document.getElementById("theme-select");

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

select.addEventListener("change", () => {
    changeTheme(select.value);
});

async function changePage(url) {
    if (url) {
        setData = await getLegoSets(url);
        cardCreator.updateData(setData.results);

        updateButtons();

        container.innerHTML = "";
        cardCreator.renderCards();
    }
}

async function changeTheme(themeId) {
    if (themeId === "all") {
        setData = await getLegoSets();
    } else {
        const themeUrl = `${apiUrl}?theme_id=${themeId}`;
        setData = await getLegoSets(themeUrl);
    }

    cardCreator.updateData(setData.results);
    container.innerHTML = "";
    updateButtons();
    cardCreator.renderCards();
}

async function renderThemes() {
    const themeUrl = "https://rebrickable.com/api/v3/lego/themes/?page_size=1000";
        
    const themes = await getLegoSets(themeUrl)
    // console.log(themes)

    themes.results.sort((a, b) => a.name.localeCompare(b.name))

    themes.results.forEach(theme => {
        const opt = document.createElement("option");
        opt.value = theme.id;
        opt.textContent = theme.name; 
        select.appendChild(opt);       
    });
} renderThemes();

init();
