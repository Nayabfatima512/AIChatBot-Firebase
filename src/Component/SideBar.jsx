
import React from "react";
import {
  Bot,
  Plus,
  MessageSquare,
  LogOut,
  User
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { logoutUser } from "@/firebase/auth";

function SideBar({ onNewChat, chats, onSelectChat }) {

  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <aside className="w-72 h-screen bg-zinc-900 border-r border-zinc-800 flex flex-col p-4 text-white">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-violet-600 p-2 rounded-lg">
          <Bot size={24} />
        </div>

        <h1 className="text-xl font-bold">
          AI Assistant
        </h1>
      </div>

      {/* New Chat Button */}
      <button

        onClick={onNewChat}
        className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 rounded-lg p-3 transition"
      >
        <Plus size={20} />
        New Chat
      </button>

      {/* Recent Chats */}
      <div className="mt-8 flex-1 overflow-y-auto">

        <p className="text-xs text-zinc-500 font-semibold mb-4">
          RECENT CHATS
        </p>
        {
          chats.length === 0 ? (
            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-800 cursor-pointer">
              <MessageSquare size={18} />
              <span className="text-sm">No conversations yet</span>
            </div>
          ) : (
            chats.map((chat) => (
              <button

              onClick={()=>onSelectChat(chat.id)}
                key={chat.id}
                className="w-full flex items-center gap-3 p-3 rounded-lg text-sm text-zinc-300 hover:bg-zinc-800 text-left"
              >
                <MessageSquare size={18} />

                <span className="truncate">
                  {chat.title}
                </span>
              </button>
            ))
          )
        }



      </div>

      {/* User Profile */}
      <div className="border-t border-zinc-800 pt-4">

        <div className="flex items-center gap-3 mb-4">
          <div className="bg-zinc-700 p-2 rounded-full">
            <User size={20} />
          </div>

          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">
              {user?.displayName || "User"}
            </p>

            <p className="text-xs text-zinc-400 truncate">
              {user?.email}
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-zinc-800 text-zinc-300 transition"
        >
          <LogOut size={18} />
          <span className="text-sm">Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default SideBar;
