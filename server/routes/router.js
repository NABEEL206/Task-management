const express = require('express')

const projectController = require("../controllers/projectController")
const userController = require('../controllers/userController')
const jwtMiddleware = require('../middlewares/jwtMiddleware')
const multerMiddleware = require('../middlewares/multerMiddleware')



// router object
const router = new express.Router()
// -------------

// register: http://localhost:3000/register
router.post('/register',userController.registerController)

// Login: http://localhost:3000/login
router.post('/login',userController.loginController)

// Add project: http://localhost:3000/add-projects

router.post('/add-projects',jwtMiddleware,multerMiddleware.single('projectIMG'),projectController.addProjectController)


module.exports = router