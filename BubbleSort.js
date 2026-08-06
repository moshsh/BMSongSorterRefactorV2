
const db = require("./Database");
class BubbleSort {
    constructor(state) {       
        console.log("constructor called");
        console.dir(state, { depth: 5 });
            this.loadState(state);
            return;        
    }

    /**
     * Returns the two songs currently being compared.
     */
    getCurrentComparison() {
        if (this.state.finished) {
            return null;
        }
        console.log('CC is: ' + this.state);
        let leftId = this.state.songs[this.state.j];
        let rightId = this.state.songs[this.state.j + 1];
        console.log("leftId:", leftId);
        console.log("rightId:", rightId);
        console.log(typeof leftId);
        console.log(typeof rightId);
        return {
            left: {
                id: leftId,
                name: db.getSongName(leftId),
                image: db.getSongImage(leftId),
                index: this.state.j
            },
            right: {
                id: rightId,
                name: db.getSongName(rightId),
                image: db.getSongImage(rightId),
                index: this.state.j + 1
            }
        };
    }

    /**
     * User chooses which song should come first.
     *
     * leftWins = true  -> keep current order
     * leftWins = false -> swap songs
     */
    choose(leftWins) {
        if (this.state.finished) {
            return;
        }

        if (!leftWins) {
            const categories = this.state.categories;

            [categories[this.state.j], categories[this.state.j + 1]] = [
                categories[this.state.j + 1],
                categories[this.state.j]
            ];

            this.state.swapped = true;
        }

        return this.advance();
    }

    /**
     * Advances the bubble sort state.
     */
    advance() {
        const s = this.state;

        s.j++;

        // End of current pass
        if (s.j >= s.songs.length - s.i - 1) {

            // Already sorted
            if (!s.swapped) {
                s.finished = true;
                return;
            }

            s.i++;
            s.j = 0;
            s.swapped = false;

            // Entire array sorted
            if (s.i >= s.songs.length - 1) {
                s.finished = true;
            }
        }
        return this.state;
    }

    /**
     * True when sorting is complete.
     */
    isFinished() {
        return this.state.finished;
    }

    /**
     * Returns the current ordering.
     */
    getSortedSongs() {
        return [...this.state.categories];
    }

    /**
     * Returns a deep copy of the current state.
     */
    getState() {
        return JSON.parse(JSON.stringify(this.state));
    }

    /**
     * Returns a JSON string suitable for saving.
     */
    serialize() {
        console.log("serialize called");
        console.dir(this.state, { depth: null });
        return JSON.stringify(this.state);
    }

    /**
     * Loads state from an object or JSON string.
     */
    loadState(state) {
        const names = state.categories.map(category => category.name);
        state.songs ??= db.getSongIds(names);
        const songs = state.songs;
        console.log('categories = ' + names);
        console.log('i = ' + state.i);
        console.log('j = ' + state.j);
        console.log('swapped = ' + state.swapped);
        console.log('finished = ' + state.finished);
        console.log('songs = ' + songs);
        this.state = state;
    }
}

module.exports = BubbleSort;