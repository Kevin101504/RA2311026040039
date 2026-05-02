const url = "http://20.207.122.201/evaluation-service/logs";

async function Log(stack,level,pkg,message){
    try{
        let response = {};
        const request = {
                "stack":stack,
                "level":level,
                "package":pkg,
                "message":message
            }
        fetch(url,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(request)
        }).then(res=>res.json).then(data=>response=data);
        console.log(request)
        console.log(response)
    }
    catch{
        console.log("Error logging")
    }
};

module.exports = Log;