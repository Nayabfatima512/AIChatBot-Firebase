import AIChat from '@/components/kokonutui/ai-chat'
import React, { useEffect, useState } from 'react'
// import { getGroqChatCompletion } from '../../srvices/groq'
import { db } from '@/firebase/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { useAuth } from '@/context/AuthContext'
//for dispaly chat history 
import {
    getDocs,
    query,
    orderBy
} from 'firebase/firestore';

//adding Reasing in chat Area
import { getGroqChatStream } from '../../srvices/groq'


export const ChatArea = ({ currentchatId, setCurrentchatId }) => {
    const { user } = useAuth();
    const [message, setMessage] = useState([]);
    const [status, setStatus] = useState('ready');

    //creating stats for reasoning process
    const [reasoningSteps, setReasoningSteps] = useState([]);
    const [isThinking, setIsThinking] = useState(false);
    const [thinkingPrompt, setThinkingPrompt] = useState("");
    const [thinkingAnswer, setThinkingAnswer] = useState("");
    // clear the old conversation message remove 
    /*  useEffect(()=>{
         if(currentchatId ===null){
              setMessage((prev) => {
             return prev.length > 0 ? [] : prev;
         });
         }
     },[currentchatId]); */


    //this function show the previous chat in chatArea if we select in sidebar
    useEffect(() => {

        const fetchMessages = async () => {

            // Agar new chat hai to messages clear karo
            if (!currentchatId) {
                setMessage([]);
                return;
            }

            if (!user) return;

            try {
                const messagesRef = collection(
                    db,
                    "users",
                    user.uid,
                    "chats",
                    currentchatId,
                    "messages"
                );

                const q = query(
                    messagesRef,
                    orderBy("createdAt", "asc")
                );

                const snapshot = await getDocs(q);

                const messagesList = snapshot.docs.map((doc) => ({
                    ...doc.data(),
                    id: doc.id
                }));

                setMessage(messagesList);

                console.log("Loaded Messages:", messagesList);

            } catch (error) {
                console.log("Fetch Messages Error:", error);
            }
        };

        fetchMessages();

    }, [currentchatId, user]);

    const createChat = async (firstMessage) => {
        try {
            const docRef = await addDoc(collection(db, "users", user.uid, "chats"),
                {
                    title: firstMessage.slice(0, 30),
                    createdAt: serverTimestamp(),
                    updatedAt: serverTimestamp()
                }
            );
            setCurrentchatId(docRef.id);
            return docRef.id;
        } catch (err) {
            console.log("chat creation error", err);
            throw err;

        }
    }

    // save message in fireStore
    const saveMessage = async (chatId, text, role, extraData = {}) => {
        try {
            await addDoc(collection(db, "users", user.uid, "chats", chatId, "messages"), {
                text: text,
                role: role,
                ...extraData,
                createdAt: serverTimestamp()
            });
            console.log("message saved");

        } catch (err) {
            console.log("error is occur:", err);
            throw err;
        }
    }

    const handleSend = async (text) => {

        const userMessage = {
            id: crypto.randomUUID(),
            role: "user",
            text: text,
        };

        setMessage((prev) => [...prev, userMessage]);
        setStatus("submitted");

        // Reasoning progress steps
        const steps = [
            {
                id: "1",
                kind: "thought",
                text: "Understanding your question..."
            },
            {
                id: "2",
                kind: "thought",
                text: "Preparing your response..."
            }
        ];

        setReasoningSteps(steps);
        setIsThinking(true);

        try {

            // 1. Check existing chat
            let chatId = currentchatId;

            // 2. Create new chat if needed
            if (!chatId) {
                chatId = await createChat(text);
            }

            // 3. Save user message
            await saveMessage(
                chatId,
                userMessage.text,
                userMessage.role
            );

            // 4. Create empty assistant message
            const assistantMessage = {
                id: crypto.randomUUID(),
                role: "assistant",
                text: "",
                reasoningSteps: steps
            };

            // Add empty assistant message to UI
            setMessage((prev) => [...prev, assistantMessage]);

            // 5. Start streaming
            setStatus("streaming");
            // Create conversation history
            const conversation = [
                ...message.map((msg) => ({
                    role: msg.role,
                    content: msg.text
                })),

                // Current user message
                {
                    role: "user",
                    content: text
                }
            ];

            const reply = await getGroqChatStream(conversation, (chunk) => {

                // Every new chunk updates the same assistant message
                setMessage((prev) =>
                    prev.map((msg) =>
                        msg.id === assistantMessage.id
                            ? { ...msg, text: msg.text + chunk }
                            : msg
                    )
                );

            });

            // 6. Save complete assistant response in Firestore
            await saveMessage(
                chatId,
                reply,
                "assistant",
                // { reasoningSteps: steps }
            );

            // 7. Streaming completed
            setIsThinking(false);
            setStatus("ready");

        } catch (error) {

            console.log("Streaming Error:", error);
            setIsThinking(false);
            setStatus("error");

        }
    };

    return (
        <div className="flex-1 h-screen w-full" >
            <AIChat
                messages={message}
                status={status}
                onSend={handleSend}
                reasoningSteps={reasoningSteps}
                placeholder='Ask Anything ...'

            />
        </div>
    )
}
