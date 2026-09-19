/* GET home page. */

var express = require('express');
var router = express.Router();
const db = require("../Database");

router.get('/', function (req, res) {    
    const categories = db.getCategories();

    res.render("index", {
        title: "BABYMETAL Song Sorter",
        categories
    });
});

module.exports = router;
