


// classes functionality: this class takes the user email from their account in localStorage, makes a key
// and makes it usable throughout the class. That storage key is then used as the key for the array of sets stored.
// it then has functions inside of it that can then be accessed whenever an instance of the class is made.
// The first function pulls the localstorage array and gives it to whatever called it.
// the second function checks if the localstorage array has marked a set as collected and returns either true or false.
// the third function either adds a set to the localStorage array or removes it, and then returns a boolean via comparing
// the setIndex variable to negative one. basically, it allows the calling function to know if the set exists or not.

export default class collection {

    // this is the constructor, it uses the user email to make the key that localStorage will be using.
    // a clear example of this would be down inside of toggleSet, where it stores the values with a key.
    constructor(email) {
        this.storageKey = `legoCollection-${email}`;
    }

    // Gets the current collection from local storage
    // This is important because for setList to properly create cards based off of the localStorage it calls it
    getCollection() {
        return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    }

    // Checks whether a particular set is already collected.
    // this is used for when loading the setList.html. It will return true if the set num is the same as one in the collection.
    // which is then used to mark sets if they are collected.
    hasSet(setNum) {
        const collection = this.getCollection();

        return collection.some(set => set.set_num === setNum);
    }

    // Adds a set if it isn't collected, or removes it if it is.
    toggleSet(set) {
        const collection = this.getCollection();

        const setIndex = collection.findIndex(
            collectedSet => collectedSet.set_num === set.set_num
        );

        if (setIndex === -1) {
            // this will add the set to the array
            collection.push({
                set_num: set.set_num,
                name: set.name,
                year: set.year,
                num_parts: set.num_parts,
                set_img_url: set.set_img_url,
                set_url: set.set_url
            });
        } else {
            // this will remove the set from the array
            collection.splice(setIndex, 1);
        }
        // this adds the array into localStorage, with the legoCollection-${email} as the key, and the array as the info connected to it.
        localStorage.setItem(this.storageKey, JSON.stringify(collection));

        return setIndex === -1;
    }
}