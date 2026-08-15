
const db = require("./Database");
class BubbleSort {
    constructor(state,start) {       
        console.log("constructor called");
        console.dir(state, { depth: 5 });
        if (start) {
            this.loadState(state, start);
            this.loadState(state, false);
        } else {
            this.loadState(state, false);
        }
            return;        
    }

    /**
     * Returns the two songs currently being compared.
     */
    getCurrentComparison() {
        if (this.state.finished) {
            return null;
        }
        console.log('getCC called, CC is: ');
        console.dir(this.state, { depth: 5 });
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
        console.log("choose method called with " + leftWins);
        const next = structuredClone(this.state);

        if (this.state.finished) {
            return;
        }

        const iterationNumber = this.state.i;
        const roundNumber = this.state.j;

        const leftSongId = this.state.songs[roundNumber];
        const rightSongId = this.state.songs[roundNumber + 1];


        next.record[leftSongId] ??= {};
        next.record[leftSongId][rightSongId] = leftWins;

        if (leftWins) {
            next.songs[roundNumber] = rightSongId;
            next.songs[roundNumber + 1] = leftSongId;
            next.swapped = true;
        } else {
            next.swapped = false;
        }

        next.j = roundNumber + 1;


        const end = next.songs.length - 1 - next.i;

        if (next.j >= end) {
            if (!next.swapped) {
                next.finished = true;
            } else {
                next.i++;
                next.j = 0;
                next.swapped = false;
            }
        }
        this.state = next;
        return next;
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
        return [...this.state.songs];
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
    loadState(state,start) {
        console.log("load state called with start = " + start);
        console.dir(state, { depth: 5 });

        const names = state.categories.map(category => category.name);       
        if (start) {
            console.log('start scenario encountered, start is ' + start)
            state.songs = db.getSongIds(names);
            state.record = [];
        }
        console.log('passed songs and record intialiser')
        console.dir(state, { depth: 5 });
        this.state = state;
        console.log('passed state updater, this.state is: ')
        console.dir(this.state, { depth: 5 });

        console.log('passed songs updater, state is: ')
        console.dir(state, { depth: 5 });
    }
}

module.exports = BubbleSort;