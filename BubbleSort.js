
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
        if (this.state.additionalSongs === undefined) {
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
        } else {
            //--Additional Songs Flow --//

            if (this.state.binaryPhase === "start") {
                this.state.binaryKey =
                    this.state.additionalSongs[this.state.binaryIteration];

                this.state.binaryLeft = 0;
                this.state.binaryRight = this.state.songs.length;
                this.state.binaryPhase = "search";
            }

            if (this.state.binaryPhase === "search") {

                // Need a comparison from the user
                if (this.state.binaryComparisonResult === undefined) {
                    this.state.binaryMid = Math.floor(
                        (this.state.binaryLeft + this.state.binaryRight) / 2
                    );

                    const a = this.state.songs[this.state.binaryMid];
                    const b = this.state.binaryKey;

                    return {
                        left: {
                            id: a,
                            name: db.getSongName(a),
                            image: db.getSongImage(a)
                        },
                        right: {
                            id: b,
                            name: db.getSongName(b),
                            image: db.getSongImage(b)
                        }
                    };
                }

                // User says: songs[mid] <= key
                if (this.state.binaryComparisonResult === "lessOrEqual") {
                    this.state.binaryLeft = this.state.binaryMid + 1;
                }

                // User says: songs[mid] > key
                else if (this.state.binaryComparisonResult === "greater") {
                    this.state.binaryRight = this.state.binaryMid;
                }

                // Comparison has been consumed
                this.state.binaryComparisonResult = undefined;

                // Binary search is finished
                if (this.state.binaryLeft >= this.state.binaryRight) {
                    this.state.binaryInsertAt = this.state.binaryLeft;
                    this.state.binaryPhase = "insert";

                    return this.binarySortStep();
                }

                // Ask for the next comparison
                return this.binarySortStep();
            }

            if (this.state.binaryPhase === "insert") {
                const key = this.state.binaryKey;

                // Make room for the additional song
                this.state.songs.splice(
                    this.state.binaryInsertAt,
                    0,
                    key
                );

                // Move to the next additional song
                this.state.binaryIteration++;

                this.state.binaryPhase = "start";

                // All additional songs have been inserted
                if (
                    this.state.binaryIteration >=
                    this.state.additionalSongs.length
                ) {
                    this.state.binaryPhase = "done";

                    return {
                        done: true
                    };
                }

                return this.binarySortStep();
            }
        }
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
        }

        const end = next.songs.length - 1 - next.i;

        if (roundNumber + 1 >= end) {
            if (!next.swapped) {
                next.finished = true;
            } else {
                next.i++;
                next.j = 0;
                next.swapped = false;
            }
        } else {
            next.j++;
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

               
        if (start) {
            console.log('start scenario encountered, start is ' + start)
            state.songs = db.getSongIds(state.categories);
            if (state.songs.length == 0) {
                throw new Error('No songs found in category ' + state.categories[0]);
            }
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