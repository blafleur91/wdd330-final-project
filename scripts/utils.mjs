// Need to change this into a class, but will do it later.


export default class utils {

    constructor() {
        this.navbutton = document.querySelector('#ham-btn');
        this.navlinks = document.querySelector('#nav-bar');
    }

    init() {
        // Toggle the show class off and on
        if (this.navbutton && this.navlinks) {
            this.navbutton.addEventListener('click', () => {
                this.navbutton.classList.toggle('show');
                this.navlinks.classList.toggle('show');
            });
        }
        this.displayYear();
        this.displayLastModified();
    }

    displayYear() {
        const today = new Date();
        const currentYear = document.getElementById("currentYear")
        if (currentYear) {
            currentYear.innerHTML = `${today.getFullYear()}`;
        }
    }

    displayLastModified() {
        const lastMod = document.getElementById("lastModified");
        if (lastMod) {
            lastMod.innerHTML = document.lastModified;
        }
        
    }
}