var express = require('express');
var router = express.Router();
const BubbleSort = require('../BubbleSort');
const Database = require("../Database");
let sorter;

// Render sort page
router.get('/', function (req, res) {
    res.render('sort', {
        title: "天下一メタル武道会"
    });
});

// BubbleSort API
router.get('/:state', function (req, res) {
    let start = req.query.start === 'true';
    console.log('Sort page accessed, start = ' + start);
    let json = Buffer
        .from(req.params.state, "base64url")
        .toString("utf8");
    let parsedJson = JSON.parse(json);
    console.log('Json parsed: ');
    console.dir(parsedJson, { depth: 5 });
    if (start) {
        try {
            sorter = new BubbleSort(parsedJson, start);
            console.log('Sort page accessed, new Bubblesort complete with start = ' + start + ', sorter is: ')
            console.dir(sorter, { depth: 5 });
        } catch (err) {
            console.error(err.stack);
            return res.render('error');
        }
    } else {
        console.log('Sort page accessed, new Bubblesort called with start = ' + start + ', sorter is: ')
        console.dir(sorter, { depth: 5 });
        if (sorter === undefined) {
            sorter = new BubbleSort(parsedJson, false);
        } else {
            sorter = new BubbleSort(sorter.state, false);
        }
        
    }

    if (sorter.isFinished()) {
        console.log('sorter is determined to be finished, sorter.state.record.length is ' + sorter.state.record.length);
        if (sorter.state.record.length > 0) {
            sorter.state.record = [];
            let serialized = sorter.serialize();
            let state = Buffer
                .from(serialized)
                .toString("base64url");
            return res.redirect(`/sort/${state}`);
        }
        let songs = sorter.getSortedSongs();
        songs = songs.reverse();
        let results = songs.map(id => ({
            id,
            name: Database.getSongName(id),
            image: Database.getSongImage(id)
        }));
        return res.render('results', {
            title: "天下一メタル武道会",
            songs: results
        });
    }
    
    let comparison = sorter.getCurrentComparison();
    console.log('current comparison retrieved successfully...');
    console.dir(sorter, { depth: 5 });
    console.dir(comparison, { depth: 5 });
    console.log('checking if comparison has been made before...');
    let left = sorter.state.record?.[comparison.left.id]?.[comparison.right.id];
    let right = sorter.state.record?.[comparison.right.id]?.[comparison.left.id];

    if (left !== undefined) {
        console.log('Determined that comparison has already been made (left record == ' + left + ') ...');
        console.dir(sorter, { depth: 5 });
        sorter.choose(left);

        let serialized = sorter.serialize();

        console.log("serialized:");
        console.log(serialized);
        console.log("type:", typeof serialized);
        console.log("isBuffer:", Buffer.isBuffer(serialized));

        let state = Buffer
            .from(serialized)
            .toString("base64url");

        console.log("encoded state:", state);

        let decoded = Buffer
            .from(state, "base64url")
            .toString("utf8");

        console.log("decoded state:", decoded);

        res.redirect(`/sort/${state}`);
    } else if (right !== undefined) {
        console.log('Determined that comparison has already been made (right record == ' + right + ') ...');
        console.dir(sorter, { depth: 5 });
        sorter.choose(right);

        let serialized = sorter.serialize();

        console.log("serialized:");
        console.log(serialized);
        console.log("type:", typeof serialized);
        console.log("isBuffer:", Buffer.isBuffer(serialized));

        let state = Buffer
            .from(serialized)
            .toString("base64url");

        console.log("encoded state:", state);

        let decoded = Buffer
            .from(state, "base64url")
            .toString("utf8");

        console.log("decoded state:", decoded);

        res.redirect(`/sort/${state}`);
    }

    

    let newState = sorter.serialize();
    console.log('about to render new sort page with new state: ' + newState);

    res.render('sort', {
        title: "天下一メタル武道会",
        comparison,
        state: newState
    });
});

router.post("/choose", (req, res) => {
    const leftWins =
        req.body.leftWins === true ||
        req.body.leftWins === "true";

    sorter.choose(leftWins);

    const serialized = sorter.serialize();
    const state = Buffer
        .from(serialized)
        .toString("base64url");

    const redirect = `/sort/${state}`;

    console.log("redirect:", redirect);

    res.json({ redirect });
});

module.exports = router;