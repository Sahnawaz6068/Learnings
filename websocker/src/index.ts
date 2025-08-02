import {WebSocketServer} from "ws";

const wss=new WebSocketServer({port:8080});

let userCount=0;
let allSocket=[];
wss.on("connection",(socket)=>{
    allSocket.push(socket);
    console.log("New user connected to server");
    userCount=userCount+1;
    console.log("User connecteed:")
    console.log(userCount);

    socket.on("message",(message)=>{
        for(let i=0;i<allSocket.length;i++){
            const s=allSocket[i];
            s.send(message.toString());
        }
        // console.log("message received: "+message.toString());
        // setTimeout(()=>{
        //     socket.send(message.toString()+":sent from the server");
        // },500)
    })
})

// console.log("Wss");   
//50:00 here the model of websocket room written