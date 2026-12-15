import React from 'react'
import {useAuth } from './context/AuthContext'
import { Dashboard } from './pages/Dashboard';
import { AuthPage } from './pages/AuthPage';


function App() {
  const {user,loading} = useAuth();
  if(loading){
    return <h1>Loading...</h1>
  }
   if (loading) return <p>Loading...</p>;

  if (!user) return <AuthPage />;

  return <Dashboard />;
}

export default App