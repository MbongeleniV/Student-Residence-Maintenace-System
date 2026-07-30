const express=require("express");
const bcrypt=require("bcryptjs");
const rateLimit=require("express-rate-limit");

const db=require("../db");

const signupLimiter= rateLimit({
windowMs:5 * 60 * 1000,//5 minutes
max:5,
message:{success:false,
         message:"Too many signup attempts. please try again in 5 minutes"

}
});
const router=express.Router();

router.post("/studentSignUp", signupLimiter , async(req,res)=>{//router for studentSignup
console.log(req.body);
const {Name,Surname,Gender,Email,StudentNumber,Password}=req.body;
const hashedPassword=await bcrypt.hash(Password,10);
const sql="INSERT INTO students (Name,Surname,Gender,Email,StudentNumber,Password) VALUES(?,?,?,?,?,?)";
db.query(sql,[Name,Surname,Gender,Email,StudentNumber,hashedPassword],(err,result)=>{

     if(err){
      // res.send("couldnt create an account");
       return res.json({
        success: false,
        message: "Couldn't create an account."
    });
     }
     else{
        //res.send("account created succesfully");
        res.json({
    success: true,
    message: "Account created successfully."
});
     }
})

});

router.post("/studentLogin",(req,res)=>{//router for Student login
    console.log(req.body);
    const {StudentNumber,Password}=req.body;
    const sql="SELECT * FROM students WHERE StudentNumber=?";
    db.query(sql,[StudentNumber,Password], async(err,result)=>{
     if(err){
       return res.send("Error : "+err)
     }
     if(result.length==0){
       return res.send("User not found");
     }
     const user=result[0];
     const isMatch=await bcrypt.compare(Password,user.Password);

     if(!isMatch)return res.send("Incorect Password");
     else{
        res.send("Login succesfull")
    
     }
      
     req.session.user=user;
     
    })
});

router.post("/adminSignUp", async (req,res)=>{
const {Name,Surname,Gender,Email,StaffNumber,Password}=res.body;
const sql="INSERT INTO admins (Name,Surname,Gender,Email,StaffNumber,Password) VALUES(?,?,?,?,?,?,?)";
const hashedPassword=await bcrypt.hash(Password,10);
db.query(sql,[Name,Surname,Gender,Email,StaffNumber,hashedPasswordPassword], (err,result)=>{
    if(err){
        return res.send("Error: "+err);
    }
    else{
        res.send("user created succesfully");
    }
})

});

router.post("/adminLogin",(req,res)=>{//route for admin login
const {StaffNumber,Password}=req.body;
const sql="SELECT * FROM admins WHERE StaffNumber=?";
db.query(sql[StaffNumber,Password] ,async(err,result)=>{
    if(err)return res.send("Error: "+err);
    if(result.length==0){
        return res.send("User not found");
    }
    const admin=result[0];
    const isMatch=await bcrypt.compare(Password,user.Password);

    if(!isMatch)return res.send("incorrect password");

    req.session.admin=admin;

})

});

router.post("/maintenanceSignUp",async(req,res)=>{
    const{Name,Surname,Gender,Email,StaffNumber,Password}=req.body;
    const sql="INSERT INTO maintenance (Name,Surname,Gender,Email,StaffNumber,Password) VALUES(?,?,?,?,?,?,?)";
    const hashedPassword=await bcrypt(Password,10);
    db.query(sql,[Name,Surname,Gender,Email,StaffNumber,hashedPassword],(err,results)=>{
        if(err){
            return res.send("Error: "+err);
        }
        else{
            res.send("User created succesfully");
        }
    })
});

router.post("/maintenanceLogin",(req,res)=>{
    const {StaffNumber,Password}=req.body;
    const sql="SELECT * FROM maintenance WHERE StaffNumber=?";
    db.query(sql,[StaffNumber,Password], async(err,result)=>{
        if(err)return res.send("ERROR : "+err);
        if(result.length==0){
            return("user not found")
        }
        const mantainanceTeamMember=result[0];
        const isMatch=await bcrypt.compare(Password,user.Password);

        if(!isMatch){
            return res.send("incoreect password");
        }
        req.session.mantainanceTeamMember=mantainanceTeamMember;

    })
});

router.post("/SubmittReports",async(req,res)=>{//router for submitting residence maintenance reports
    
    const {Name,Surname,Email,StudentNumber,IssueDescription}=req.body;
    const studentID=req.session.user.studentID;
    const sql="INSERT INTO reports (studentID,Name,Surname,Email,StudentNumber,IssueDescription) VALUES(?,?,?,?,?,?)";
    db.query(sql,[studentID,Name,Surname,Email,StudentNumber,IssueDescription],(err,result)=>{

        if(err){
          return res.send("Error: "+err);
        }
        else{
            res.send("Report is submitted succesfully")
        }
    })
});

router.get("/StudentData",(req,res)=>{//route for retrieving Stdent data
    if(!req.session.student){
        return res.status(401).send("Not authorised")
    }
    const sql="SELECT ";
    db.query(sql,[StudentId],(err,result)=>{
        if(err)return res.send("Error: "+err);
        if(result.length==0)return("User not found")
            const user=results[0];
        res(json(user));
    })
})

router.get("/AdminData",(req,res)=>{
  if(!req.session.admin){
    return res.status(401).send("Not Authorised ..login")
  }
  const sql="SELECT";
  db.query(sql,[], (err,result)=>{
 if(err){
    return res.send("Error: "+err)
 }
 if(result.length==0)return res.send("user not found");
  })
   const user=result[0];
   res.send(json(user));

});
router.get("/MantenanceTeamMemberData",(req,res)=>{
    const sql="SELECT";
    db.query(sql,[],(err,result)=>{
        if(err){}
    })
})
module.exports=router;

