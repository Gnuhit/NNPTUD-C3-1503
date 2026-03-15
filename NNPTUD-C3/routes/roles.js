var express = require('express');
var router = express.Router();

let roleModel = require('../schemas/roles');
let userModel = require('../schemas/users');


/* GET roles */
router.get('/', async function(req,res,next){

    let result = await roleModel.find({});

    res.send(result);

});


router.get('/:id', async function(req,res,next){

    try{

        let id = req.params.id;

        let result = await roleModel.findOne({
            _id:id
        });

        res.send(result);

    }catch(error){
        res.send(error);
    }

});


/* CREATE ROLE */
router.post('/', async function(req,res,next){

    try{

        console.log("BODY:", req.body);

        let role = new roleModel(req.body);

        await role.save();

        res.send(role);

    }catch(error){
        res.send(error);
    }

});


/* UPDATE ROLE */
router.put('/:id', async function(req,res,next){

    try{

        let id = req.params.id;

        let result = await roleModel.findByIdAndUpdate(
            id,
            req.body,
            {new:true}
        );

        res.send(result);

    }catch(error){
        res.send(error);
    }

});


/* DELETE ROLE */
router.delete('/:id', async function(req,res,next){

    try{

        let id = req.params.id;

        let result = await roleModel.findByIdAndDelete(id);

        res.send(result);

    }catch(error){
        res.send(error);
    }

});


/* GET USERS BY ROLE */
router.get('/:id/users', async function(req,res,next){

    try{

        let id = req.params.id;

        let result = await userModel.find({
            role:id,
            isDeleted:false
        }).populate("role");

        res.send(result);

    }catch(error){
        res.send(error);
    }

});


module.exports = router;