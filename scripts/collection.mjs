


// classes functionality: this class takes the user email from their account in localStorage,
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