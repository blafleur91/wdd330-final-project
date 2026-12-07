
// 0: Object { set_num: "0003977811-1", name: "Ninjago: Book of Adventures", year: 2022, … }
// ​
// ​
// ​
// last_modified_dt: "2024-01-24T19:20:15.546851Z"
// ​
// ​
// ​
// name: "Ninjago: Book of Adventures"
// ​
// ​
// ​
// num_parts: 1
// ​
// ​
// ​
// set_img_url: "https://cdn.rebrickable.com/media/sets/0003977811-1/136318.jpg"
// ​
// ​
// ​
// set_num: "0003977811-1"
// ​
// ​
// ​
// set_url: "https://rebrickable.com/sets/0003977811-1/ninjago-book-of-adventures/"
// ​
// ​
// ​
// theme_id: 761
// ​
// ​
// year: 2022

// import { getLegoSets } from "./rebrickableApi.mjs";


export default class cardCreation {
    constructor(data, container, modal, collection) {
        this.data = data;
        this.container = container;
        this.modal = modal;
        this.collection = collection;
    }

    renderCards() {
        this.data.forEach(set => {
        const card = document.createElement("div");
        card.classList.add("card");
        // this.container.innerHTML = "";

        card.addEventListener('click', () => {
            this.modal.innerHTML = '';
            this.modal.innerHTML = `
            <h2>${set.name}</h2>
            <button type="button" id="closeModal" class="modal-button">X</button>
            <div class="modal-details">
            <img src="${set.set_img_url}" alt="Box Art for ${set.name}" loading="lazy">
            <div>
            <p><strong>Set Number:</strong> ${set.set_num}</p>
            <p class='year'><strong>Year Released:</strong> ${set.year}</p>
            <p class='count'><strong>Piece Count:</strong> ${set.num_parts}</p>
            <p class='more'><strong>More Info:</strong><a href="${set.set_url}" target="_blank" rel="noopener noreferrer"> View on Rebrickable</a></p>
            </div>
            </div>
            `;
            this.modal.showModal();

            const closeModal = this.modal.querySelector("#closeModal");

            closeModal.addEventListener("click", () => {
                this.modal.close();
            });
        });

        card.innerHTML = `
        <h2>${set.name}</h2>
        <img src="${set.set_img_url}" alt="Box Art for ${set.name}" loading="lazy">
        <p class='year'><strong>Year Released:</strong> ${set.year}</p>
        <p class='count'><strong>Piece Count:</strong> ${set.num_parts}</p>
        `;
        if (!set.set_img_url) {
            card.innerHTML = `
            <h2>${set.name}</h2>
            <p>There is no Image available.</p>
            <p class='year'><strong>Year Released:</strong> ${set.year}</p>
            <p class='count'><strong>Piece Count:</strong> ${set.num_parts}</p>
            `;
        }
        if (this.collection) {
           const input = document.createElement("input");
           input.type = "checkbox";
           input.checked = this.collection.hasSet(set.set_num);
           input.addEventListener("click", (e) => {
            e.stopPropagation();
           });
           input.addEventListener("change", () => {
            this.collection.toggleSet(set);
           });
           card.appendChild(input);     
        }
        this.container.appendChild(card);
        });
    }

        // the purpose of the function below is so that I don't have to create a new cardCreation class everytime I want new data to show.
    updateData(newData) {
        this.data = newData;
    }

    // the commands for info are essentially results data.results.name, data.results.year, data.results.num_parts, data.results.set_num
}