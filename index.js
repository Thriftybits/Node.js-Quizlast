const express = require('express')
const sqlite3 = require('sqlite3').verbose()
const {v4:uuidv4} = require('uuid')
const HTTP_PORT = 8000
const dbSource = 'devices.db'
const db = new sqlite3.Database(dbSource)

const app = express()
app.use(express.json())
app.listen(HTTP_PORT, () => {
    console.log('Listening on port ', HTTP_PORT)
})

// CREATE -> post
// READ -> get
// UPDATE -> put
// Delete -> delete

//function(){}


// () => {} means function open and close 

// cls 
// clears the screen

// dir 
// shows directory info

// node index.js  
// runs the program

// ctrl+C 
// stops the execution 


/// CREATE ->   post
/// READ ->     get
/// UPDATE ->   put
/// DELETE ->   delete
// 

app.get('/devices',(req, res, next) => {
    // retreives devices
    // get a query string
    console.log("Inside")

    let strName = req.body.DeviceName
    let strOwner = req.body.DeviceOwner
    let strLocation = req.body.Location
    // example: https://localhost:8000/devices?type=deciduous
    let strCommand = `SELECT * FROM tblDevices WHERE Name = ?`
    // the ? is a prepared statement
    
    db.all(strCommand, [strName, strOwner, strLocation],(err,result) => {
        // replaces the value of strType into it so other code cant be inserted
        if(err){
            res.status(404).json({
                error:err
            })
        } else {
            res.status(200).json(result)
        }
    })
})

app.post('/devices',(req, res, next) => {
    // creates devices

    let strName = req.body.DeviceName
    let strOwner = req.body.DeviceOwner
    let strLocation = req.body.Location

    // example: https://localhost:8000/devices
    // body of the request: (type:deciduous, name:pear)

    let strCommand = `INSERT INTO tblDevices WHERE DeviceName = ?, DeviceOwner =?, Location = ?`
    db.run(strCommand, [strName, strOwner, strLocation], (err) => {
        if(err){
            res.status(400).json({
                error:err
            })
        } else {
            res.status(201).json({
                "message":"Success"
            })
        }
    })
})



app.put('/devices', (req, res, next) => {
    // updates devices
    let strName = req.body.DeviceName
    let strOwner = req.body.DeviceOwner
    let strLocation = req.body.Location

    // example: https://localhost:8000/devices
    // body of the request: (type:deciduous, name:pear)

    let strCommand = `UPDATE tblDevices SET DeviceName = ?, DeviceOwner =?, Location = ?`
    
    db.run(strCommand, [strOwner, strLocation, strName],(err) => {
        if(err){
            res.status(400).json({
                error:err
            })
        } else {
            res.status(201).json({
                "status": "updated",
                "message": "Device successfully updated"
            })
        }
    })
})

app.delete('/devices', (req, res, next) => {
    
    let strName = req.body.DeviceName

    console.log(req.body)

    let strCommand = `DELETE FROM tblDevices WHERE DeviceName = ?`
    db.run(strCommand,[strName],(err) =>{
        if(err){
            res.status(400).json(err)
        } else {
            res.status(201).json({
                devicename:strName
            })
        }
    })
})

/*
Section 1:

in cmd:

create new folder is what? mkdir (insert name here)

mkdir Quizlast

(make directory)

dir

(directory)

cd Quizlast

(cd is change directory)

cls 

(cls is clear)

C:\Users\lauren\OneDrive\Desktop\Business Applications\Quizlast>dir

code . 

(thats how you open this folder in vscode)



Section 2:

npm init

(initalize)

press enter until you hit entry point. you want index.js


press enter until yes

go to vscode, open that folder Quizlast

npm install express sqlite3 uuid
*/
