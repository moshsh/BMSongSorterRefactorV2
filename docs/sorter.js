// Binary insertion sort. s.sorted is ordered best first; s.queue waits to be placed.
const Sorter = {
    create(ids) {
        const s = { sorted: [], queue: [...ids], lo: 0, hi: 0 };
        this.add(s, []);
        return s;
    },
    // Append new songs, and place the first one straight away if the list is empty.
    add(s, ids) {
        s.queue.push(...ids);
        if (!s.sorted.length && s.queue.length) {
            s.sorted.push(s.queue.shift());
            s.lo = 0;
            s.hi = s.sorted.length;
        } else if (s.lo >= s.hi) {
            s.lo = 0;
            s.hi = s.sorted.length;
        }
    },
    // [new song, placed song], or null when finished
    pair(s) {
        return s.queue.length ? [s.queue[0], s.sorted[(s.lo + s.hi) >> 1]] : null;
    },
    choose(s, newSongWins) {
        if (!s.queue.length) return;
        const mid = (s.lo + s.hi) >> 1;
        if (newSongWins) s.hi = mid;
        else s.lo = mid + 1;
        if (s.lo >= s.hi) {
            s.sorted.splice(s.lo, 0, s.queue.shift());
            s.lo = 0;
            s.hi = s.sorted.length;
        }
    }
};
if (typeof module !== "undefined") module.exports = Sorter;
