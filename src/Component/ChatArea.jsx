import AIChat from '@/components/kokonutui/ai-chat'
import React ,{useEffect, useState}from 'react'
import { getGroqChatCompletion } from '../../srvices/groq'
import { db } from '@/firebase/firebase'
import { collection,addDoc,serverTimestamp } from 'firebase/firestore'
import { useAuth } from '@/context/AuthContext'


export const ChatArea = ({currentchatId,setCurrentchatId}) => {
    const {user} = useAuth();
    const [message,setMessage] = useState([]);
    const [status,setStatus] = useState('ready');
// for new chat 
    useEffect(()=>{
        if(currentchatId ===null){
             setMessage((prev) => {
            return prev.length > 0 ? [] : prev;
        });
        }
    },[currentchatId]);

const createChat = async ()=>{
    try{
        const docRef = await addDoc(collection(db,"users",user.uid,"chats"),
    {
        title:"New chat",
        createdAt:serverTimestamp(),
        updatedAt : serverTimestamp() 
    }
    );
    setCurrentchatId(docRef.id);
    return docRef.id;
    }catch(err){
        console.log("chat creation error", err);
        throw err;
        
    }
}

// save message in fireStore
const saveMessage = async (chatId,text,role)=>{
    try{
        await addDoc(collection(db,"users",user.uid,"chats",chatId,"messages"),{
            text:text,
            role:role,
            createdAt: serverTimestamp()
        });
        console.log("message saved");
        
    }catch(err){
        console.log("error is occur:", err);
        throw err;
    }
}

    const handleSend = async(text)=>{
        const userMessage = {
            id:crypto.randomUUID(),
            role:"user",
            text:text,
        };
        setMessage((prev)=> [...prev,userMessage]);
        setStatus("submitted");
    try {
        // Check karo chat already exist karti hai ya nahi
        let chatId = currentchatId;

        // Agar chat nahi hai to new chat create karo
        if (!chatId) {
            chatId = await createChat();
        }

        // User message Firestore mein save karo
        await saveMessage(chatId, userMessage.text, userMessage.role);

        // Groq se AI response lo
        const reply = await getGroqChatCompletion(text);

        const assistantMessage = {
            id: crypto.randomUUID(),
            role: "assistant",
            text: reply,
        };

        setMessage((prev) => [...prev, assistantMessage]);

        // AI response bhi save karo
        await saveMessage(chatId, assistantMessage.text, assistantMessage.role);

        setStatus("ready");

    } catch (error) {
        console.log("Error:", error);
        setStatus("error");
    }
    }
    
  return (
    <div  className="flex-1 h-screen w-full" >
        <AIChat 
            messages={message}
            status={status}
            onSend = {handleSend}
            placeholder='Ask Anything ...'
        
        />
    </div>
  )
}
