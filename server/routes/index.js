const express = require('express')
const registerUser = require('../controller/registerUser')
const checkEmail = require('../controller/checkEmail')
const checkPassword = require('../controller/checkPassword')
const userDetails = require('../controller/userDetails')
const logout = require('../controller/logout')
const updateUserDetails = require('../controller/updateUserDetails')
const searchUser = require('../controller/searchUser')

const router = express.Router()
//Express() server ka brain hai jo request-response cycle ko handle karta hai, 
//Express.Router() ek mini-app hai jiska kaam sirf routes ko organize aur manage karna hai.
//create user api
router.post('/register',registerUser)
//check user email
router.post('/email',checkEmail)
//check user password
router.post('/password',checkPassword)
//login user details
router.get('/user-details',userDetails)
//logout user
router.get('/logout',logout)
//update user details
router.post('/update-user',updateUserDetails)
//search user
router.post("/search-user",searchUser)


module.exports = router
//Agar koi aapse puche ki "Why use controllers separately?", toh aap keh sakte hain:
//"Controllers ko separate file mein rakhne ka fayda ye hai ki hum 'Separation of Concerns' achieve karte hain. 
// Router sirf URL routing handle karta hai, jabki Controller sirf business logic (database interaction, data validation) handle karta hai. Isse code testable aur maintainable banta hai."
//Aapka ye setup ek production-ready backend structure hai. Isme ab aap middleware (jaise authentication verify karne ke liye) bhi aasani se insert kar sakte hain.