
//handles all movie pages with the implementation of CRUD 

var express = require('express');
var router = express.Router();
var Movie = require('../models/Movies');      // movie model 

// show all movies, newest first
router.get('/', async function (req,res) {
    try{
        const movies = await Movie.find().sort({createdAt: -1});
        res.render('movies', {title: 'All movies' , movies: movies});   
    } catch (err) {
        console.error(err);
        res.status(500).send('Error loading movies');
    }
});
//show empty "Add Movie" form
router.get('/add',function (req,res){
    res.render('addMovie', {title: 'Add Movie!'});
});
// save the submitted form as new movie
router.post('/add', async function (req,res) {
    await Movie.create(req.body);
    res.redirect('/movies');
});

router.get('/edit/:id', async function(req,res) {
    const movie = await Movie.findById(req.params.id);
    res.render('editMovie', {title: 'Edit Movie', movie:movie});
    });
router.post('/edit/:id', async function(req,res) {
    req.body.finished = req.body.finished ? true : false;
    await Movie.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/movies');
});
//delete one movie 
router.post('/delete/:id', async function(req,res) {
    try{
        await Movie.findByIdAndDelete(req.params.id);
        res.redirect('/movies');
    } catch(err) {
        console.error(err);
        res.send('Error: ' + err.message);
    }
});

module.exports = router;
