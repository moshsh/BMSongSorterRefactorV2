var express = require('express');
var router = express.Router();

const BubbleSort = require('../BubbleSort');
let sorter;

// Render sort page
router.get('/', function (req, res) {
    res.render('sort', {
        title: "天下一メタル武道会"
    });
});

// BubbleSort API
router.get('/:state', function (req, res) {

    try {
        const json = Buffer
            .from(req.params.state, "base64url")
            .toString("utf8");
        sorter = new BubbleSort(JSON.parse(json));

    } catch (err) {
        console.error(err.stack);
        return res.render('error');
    }
    const comparison = sorter.getCurrentComparison();

    if (sorter.isFinished()) {
        return res.render('results', {
            title: "天下一メタル武道会",
            songs: sorter.getSortedSongs()
        });
    }

    res.render('sort', {
        title: "天下一メタル武道会",
        comparison,
        state: sorter.serialize()
    });
});

router.post("/choose", (req, res) => {
    const leftWins = req.body.leftWins === true || req.body.leftWins === "true";

    sorter.choose(leftWins);

    const state = Buffer
        .from(sorter.serialize())
        .toString("base64url");

    res.redirect(`/sort/${state}`);
});

module.exports = router;