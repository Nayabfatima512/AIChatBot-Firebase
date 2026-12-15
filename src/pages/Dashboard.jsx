import { ChatArea } from '@/Component/ChatArea'
import SideBar from '@/Component/SideBar'
import React,{useState} from 'react'

export const Dashboard = () => {

    const [currentchatId, setCurrentchatId] = useState(null);
    const handleNewChat = ()=>{
        setCurrentchatId(null);
    }
  return (
    <div className="flex h-screen bg-zinc-950">
        <SideBar onNewChat={handleNewChat}/>
        <div className='w-full'>
            <ChatArea 
            currentchatId= {currentchatId}
            setCurrentchatId = {setCurrentchatId}
            />
        </div>
        
    </div>
  )
}
