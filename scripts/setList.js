import utils from "./utils.mjs";
import { getLegoSets } from "./rebrickableApi.mjs";
import cardCreation from "./cardCreation.mjs";
import collection from "./collection.mjs";

const utilities = new utils();
utilities.init();

const container = document.getElementById("card-container");
const modal = document.getElementById("setModal");
const apiUrl = "https://rebrickable.com/api/v3/lego/sets/";
let setData;
let cardCreator;
let collect = null;

async function init() {
    setData = await getLegoSets();
    cardCreator = new cardCreation(setData.results, container, modal, collect);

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
    }
    // below is the functionality that makes the users collection populate the setList page.
    else if (themeId === "mine") {
        // this turns the setData, which is what stores the information to populate cards, into a blank/empty array
        setData = {};
        // this makes the results, so the array used to make the cards, get populated by the information stored in the users local storage.
        setData.results = collect.getCollection();
        // below turns of the pagination functionality as they do not need to exist in this instance.
        setData.next = null;
        setData.previous = null;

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
} 

function hasAccount() {
    const savedAccount = localStorage.getItem("account");

    if (savedAccount !== null) {
        const account = JSON.parse(savedAccount);

        document.getElementById("collection").hidden = false;
        collect = new collection(account.email);
    } else {
        document.getElementById("collection").hidden = true;
    }
}

renderThemes();
hasAccount();

init();
