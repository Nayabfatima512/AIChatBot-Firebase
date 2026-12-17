import { ChatArea } from '@/Component/ChatArea'
import SideBar from '@/Component/SideBar'
import React,{useEffect, useState} from 'react'
//importing these files from 
import { collection,getDocs,query,orderBy } from 'firebase/firestore';
import { db } from '@/firebase/firebase'
import { useAuth } from '@/context/AuthContext'





export const Dashboard = () => {
    const {user}  = useAuth();
    const [currentchatId, setCurrentchatId] = useState(null);
    const [chat ,setChat] = useState([]);
    //fetch chat history from firebase
    useEffect(()=>{
        const fetchChats = async ()=>{
            if(!user)return;
            try{
                const chatRef = collection(db, "users", user.uid,"chats");
                const q = query(chatRef, orderBy("createdAt", "desc"));
                const snapshot   = await getDocs(q);
                
                const chatList= snapshot.docs.map((doc)=>({
                    id:doc.id,
                    ...doc.data()
                }));
                setChat(chatList);
                console.log("chat history:",chatList);
                
            }catch(err){
                console.log("fetch chat Error",err);
                
            }
        }
        fetchChats();
    },[user]);
    const handleNewChat = ()=>{
        setCurrentchatId(null);
    }


    // select chat from hestory
    const handleSelectChat = (chatId)=>{
        setCurrentchatId(chatId)
    }
  return (
    <div className="flex h-screen bg-zinc-950">
        <SideBar 
        onNewChat={handleNewChat}
        chats= {chat}
        onSelectChat = {handleSelectChat}
        />
        <div className='w-full'>
            <ChatArea 
            currentchatId= {currentchatId}
            setCurrentchatId = {setCurrentchatId}
            />
        </div>
        
    </div>
  )
}
