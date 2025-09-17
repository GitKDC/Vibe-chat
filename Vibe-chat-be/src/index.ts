import { EventEmitter, WebSocketServer,WebSocket } from "ws";

const wss = new WebSocketServer({port: 8080 });

interface User {
    socket : WebSocket,
    room: String
}

let allSockets : User[] = [];

wss.on("connection", (socket) => {

    socket.on("message",(message) => {
        //@ts-ignore
        const parsedMessage = JSON.parse(message);
        if(parsedMessage.type === "join-room"){
            allSockets.push({
                socket,
                room: parsedMessage.payload.roomId
            })
        }

        if(parsedMessage.type === "chat"){
            //const currentUserRoom = allSockets.find((x) => (x.socket = socket))?.room
            let currentUserRoom = null;
            for(let i = 0; i < allSockets.length; i++){
                 const user = allSockets[i];
                 if(user && user.socket == socket){
                    currentUserRoom = user.room;
                }
            }

            for(let i = 0; i <allSockets.length; i++){
                const user = allSockets[i]; 
                if(user && user.room == currentUserRoom){
                    user.socket.send(parsedMessage.payload.message)
                }
            }
            
        }
    })

})