const express = require('express')

const router = express.Router()

//GET all workouts
router.get('/',(req, res) => {
    res.json({mssg: 'GET all workouts'})
})
   
//GET a single workout
router.get('/:id', (req, res) => {
    res.json({mssg: 'GET a single workout'})
})

//post a new workout
router.post('/', (req, res) => {
    res.json({mssg: 'post a new workout'}) 
})

//Delete a workout
router.delete('/:id', (req, res) => {
    res.json({mssg: 'delete a new workout'}) 
})

//Update a workout
router.patch('/:id', (req, res) => {
    res.json({mssg: 'Update a new workout'}) 
})



module.exports = router 