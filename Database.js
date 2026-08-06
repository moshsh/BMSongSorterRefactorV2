const Database = require("better-sqlite3");

class DB {
    constructor() {
        this.db = new Database("./allsongs.db");
    }

    getSongIds(names) {
        const placeholders = names.map(() => "?").join(", ");

        return this.db
            .prepare(`SELECT id FROM songs WHERE album IN (${placeholders}) ORDER BY RANDOM()`)
            .all(...names)
            .map(row => row.id);
    }

    getSongName(id) {
        const row = this.db
            .prepare("SELECT Title FROM songs WHERE id = ?")
            .get(id);

        return row ? row.Title : null;
    }

    getSongImage(id) {
        const row = this.db
            .prepare("SELECT Image FROM songs_images WHERE id = ?")
            .get(id);

        return row ? row.Image : null;
    }
}

module.exports = new DB();