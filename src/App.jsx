import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Chat from "./Chat";
import Login from "./Login";
import Register from "./Register";


function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  if (user) return <Chat currentUser={user} />;

  return showRegister ? (
    <Register goToLogin={() => setShowRegister(false)} />
  ) : (
    <Login
      onLogin={setUser}
      goToRegister={() => setShowRegister(true)}
    />
  );
  
}

export default App
