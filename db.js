const mysql=require("mysql2");
const db=mysql.createConnection({

    host:"localhost",
    user:"root",
    password:"MbongeleniSystems",
    database:"ResidenceMantainanceSystem"


})

db.connect(err=>{

    if(err){
        console.log("Couldn't connect to mySql");
    }
    else{
        console.log("connected to Mysql")
    }
})
module.exports=db