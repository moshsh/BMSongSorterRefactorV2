const Database = require("better-sqlite3");

class DB {
    constructor() {
        this.db = new Database("./allsongs.db");
    }

    getSongIds(categories) {
        console.log("getSongIds categories:");
        console.dir(categories, { depth: 10 });

        const hasAllAlbums = categories.some(
            category => category === "allAlbums" || category.name === "allAlbums"
        );

        const otherNames = categories
            .filter(
                category => category !== "allAlbums" && category.name !== "allAlbums"
            )
            .map(category => typeof category === "string" ? category : category.name);

        let query;
        let params = [];

        if (hasAllAlbums) {
            if (otherNames.length > 0) {
                const placeholders = otherNames.map(() => "?").join(", ");

                query = `
                SELECT s.id
                FROM songs s
                INNER JOIN albums a ON s.Album = a.Album
                WHERE a.isGroup = 0
                   OR s.Album IN (${placeholders})
                ORDER BY RANDOM()
            `;

                params = otherNames;
            } else {
                query = `
                SELECT s.id
                FROM songs s
                INNER JOIN albums a ON s.Album = a.Album
                WHERE a.isGroup = 0
                ORDER BY RANDOM()
            `;
            }
        } else {
            if (categories.length === 0) {
                return [];
            }

            const albumNames = categories.map(
                category => typeof category === "string" ? category : category.name
            );

            const placeholders = albumNames.map(() => "?").join(", ");

            query = `
            SELECT s.id
            FROM songs s
            WHERE s.Album IN (${placeholders})
            ORDER BY RANDOM()
        `;

            params = albumNames;
        }

        console.log("query:");
        console.log(query);

        console.log("params:");
        console.dir(params);

        const rows = this.db
            .prepare(query)
            .all(...params);

        console.log("songs found:", rows.length);

        return rows.map(row => row.id);
    }

    getSongName(id) {
        const row = this.db
            .prepare("SELECT Title FROM songs WHERE id = ?")
            .get(id);

        return row ? row.Title : null;
    }

    getSongImage(id) {
        let row = this.db
            .prepare("SELECT Image FROM songs_images WHERE id = ?")
            .get(id);
        if (row == null) {
            row = this.db
                .prepare("SELECT Image FROM albums WHERE Album = (SELECT Album FROM songs WHERE id = ?)")
                .get(id);
        }

        return row ? row.Image : null;
    }

    getSongAlbum(id) {
        const row = this.db
            .prepare("SELECT Album FROM songs WHERE id = ?")
            .get(id);

        return row ? row.Album : null;
    }

    getCategories() {
        return this.db
            .prepare(`
            SELECT
                Album AS name,
                Image AS image,
                CASE
                    WHEN isGroup = 1 THEN 'group'
                    ELSE 'album'
                END AS type
            FROM albums
        `)
            .all();
    }
}

module.exports = new DB();