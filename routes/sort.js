var express = require('express');
var router = express.Router();
const BubbleSort = require('../BubbleSort');
const Database = require('../Database');

// Render sort page
router.get('/', function (req, res) {
    res.render('sort', {
        title: "天下一メタル武道会"
    });
});

// BubbleSort API
router.get('/:state', function (req, res) {
    const start = req.query.start === 'true';

    console.log('Sort page accessed, start = ' + start);

    let sorter;

    try {
        // Decode state supplied in the URL
        const json = Buffer
            .from(req.params.state, "base64url")
            .toString("utf8");

        const parsedJson = JSON.parse(json);

        console.log('Json parsed:');
        console.dir(parsedJson, { depth: 5 });

        // Create a NEW sorter for this request.
        // No global sorter is shared between users.
        sorter = new BubbleSort(parsedJson, start);

        console.log(
            'BubbleSort created successfully, start = ' + start
        );

        console.dir(sorter, { depth: 5 });

    } catch (err) {
        console.error(err.stack);
        return res.render('error');
    }

    // ---------------------------------------------------------
    // Check whether the sort has finished
    // ---------------------------------------------------------

    if (sorter.isFinished()) {

        console.log(
            'Sorter is determined to be finished, ' +
            'sorter.state.record.length is ' +
            (sorter.state.record?.length ?? 0)
        );

        // If there are records from the previous pass,
        // clear them and redirect with the updated state.
        if (sorter.state.record?.length > 0) {

            sorter.state.record = [];

            const serialized = sorter.serialize();

            const state = Buffer
                .from(serialized)
                .toString("base64url");

            return res.redirect(`/sort/${state}`);
        }

        const names = sorter.state.categories;

        // Check whether the database contains any new songs
        const latestSongList = Database.getSongIds(names);

        const additionalSongs = latestSongList.filter(
            x => !sorter.state.songs.includes(x)
        );

        if (additionalSongs.length > 0) {

            console.log(
                'New Songs Detected... ' + additionalSongs
            );

            sorter.state.finished = false;
            sorter.state.additionalSongs = additionalSongs;

            sorter.state.binaryIteration = 1;
            sorter.state.binaryKey = null;
            sorter.state.binaryLeft = 0;
            sorter.state.binaryRight = 0;
            sorter.state.binaryMid = null;
            sorter.state.binaryInsertAt = null;
            sorter.state.binaryPhase = "start";

        } else {

            // -------------------------------------------------
            // Final results
            // -------------------------------------------------

            let songs = sorter.getSortedSongs();
            songs = songs.reverse();

            console.log("Results #1");

            const results = songs.map(id => ({
                id,
                name: Database.getSongName(id),
                image: Database.getSongImage(id),
                album: Database.getSongAlbum(id)
            }));

            console.dir(results, { depth: 5 });

            return res.render('results', {
                title: "天下一メタル武道会",
                songs: results
            });
        }
    }

    // ---------------------------------------------------------
    // Determine current comparison
    // ---------------------------------------------------------

    let comparison = null;

    if (sorter.state.additionalSongs === undefined) {

        comparison = sorter.getCurrentComparison();

        console.log(
            'Current comparison retrieved successfully...'
        );

        console.dir(comparison, { depth: 5 });

        // Check whether this comparison has already been made
        console.log(
            'Checking if comparison has been made before...'
        );

        const left = sorter.state.record?.[
            comparison.left.id
        ]?.[
            comparison.right.id
        ];

        const right = sorter.state.record?.[
            comparison.right.id
        ]?.[
            comparison.left.id
        ];

        if (left !== undefined) {

            console.log(
                'Determined that comparison has already been made ' +
                '(left record == ' + left + ')'
            );

            sorter.choose(left);

            console.log(
                'Sorter state after using previous left result:'
            );

            console.dir(sorter.state, { depth: 5 });

            const serialized = sorter.serialize();

            return res.render('sort', {
                title: "天下一メタル武道会",
                comparison,
                state: serialized
            });

        } else if (right !== undefined) {

            console.log(
                'Determined that comparison has already been made ' +
                '(right record == ' + right + ')'
            );

            sorter.choose(right);

            console.log(
                'Sorter state after using previous right result:'
            );

            console.dir(sorter.state, { depth: 5 });

            const serialized = sorter.serialize();

            return res.render('sort', {
                title: "天下一メタル武道会",
                comparison,
                state: serialized
            });
        }

    } else {

        // -----------------------------------------------------
        // Additional Songs Flow
        // -----------------------------------------------------

        if (
            sorter.state.binaryIteration >=
            sorter.state.songs.length
        ) {

            sorter.state.finished = true;

            let songs = sorter.getSortedSongs();
            songs = songs.reverse();

            console.log("Results #2");

            const results = songs.map(id => ({
                id,
                name: Database.getSongName(id),
                image: Database.getSongImage(id),
                album: Database.getSongAlbum(id)
            }));

            return res.render('results', {
                title: "天下一メタル武道会",
                songs: results
            });
        }

        comparison = sorter.getCurrentComparison();
    }

    // ---------------------------------------------------------
    // Render next comparison
    // ---------------------------------------------------------

    const newState = sorter.serialize();

    console.log(
        'About to render new sort page with new state: ' +
        newState
    );

    res.render('sort', {
        title: "天下一メタル武道会",
        comparison,
        state: newState
    });
});


// -------------------------------------------------------------
// Choose API
// -------------------------------------------------------------

router.post("/choose", (req, res) => {

    const leftWins =
        req.body.leftWins === true ||
        req.body.leftWins === "true";

    let sorter;

    try {

        /*
         * The state now comes from the client rather than
         * from a global server-side BubbleSort instance.
         */
        let state = req.body.state;

        // If state arrived as a JSON string, parse it.
        if (typeof state === "string") {
            state = JSON.parse(state);
        }

        console.log("Choose request received:");
        console.dir({
            leftWins,
            state
        }, { depth: 5 });

        // Create a fresh sorter for this request
        sorter = new BubbleSort(state, false);

        // Apply the user's choice
        sorter.choose(leftWins);

        // Serialize updated state
        const serialized = sorter.serialize();

        const stateEncoded = Buffer
            .from(serialized)
            .toString("base64url");

        const redirect = `/sort/${stateEncoded}`;

        console.log("redirect:", redirect);

        res.json({
            redirect
        });

    } catch (err) {

        console.error(
            'Error processing /choose:',
            err.stack
        );

        return res.status(400).json({
            error: 'Invalid sort state'
        });
    }
});


module.exports = router;