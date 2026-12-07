const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
app.use(express.json());


app.listen(port, function () {
    console.log("Server is running on port: http://localhost:" + port);
    
});
const users=[
    {
    "id":1,
    "name":"John Doe",
    "image":"john.png",
    "gender":"Male"
},
{
    "id":2,
    "name":"Jane Doe",
    "image":"jane.png",
    "gender":"Female"
}
    
]
var newId=3;
app.get("/api/users",function(req,res){
    if(users.length==0){
        res.status(200).json({
            "message":"0 users found"
        })
    }
    res.status(200).json(users);
});
function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id==id){
            return i;
        }
    }
    return -1;
}

app.get("/api/users/:uid",function(req,res){
    var id=Number(req.params.uid);
    var index=findIndex(id);
    if(index==-1){
        res.status(400).json({"message":"user not found"});
    }

    return res.status(200).json(users[index]);
})
app.listen(port, function () {
    console.log("Server is running on port: http://localhost:" + port);
    
});

//app.use(express.json());
app.post("/api/users",function(req,res){
    if(!req.body.name)
    {
        res.status(400).json({"message":"Name is required"})

    }
    if(!req.body.image)
    {
        res.status(400).json({"message":"Image is required"})

    }
    if(!req.body.gender)
    {
        res.status(400).json({"message":"Gender is required"})

    }
    const newUser={
        "id":newId++,
        "name":req.body.name,
        "image":req.body.image,
        "gender":req.body.gender
    }
    users.push(newUser);
    return res.status(201).json({
        "message":"User added successfully",
        newUser
    })
    });
app.listen(port, function () {
    console.log("Server is running on port: http://localhost:" + port);
});