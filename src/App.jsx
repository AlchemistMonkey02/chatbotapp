import Chatbot from './components/Chatbot/Chatbot'
import defaultConfig from './components/Chatbot/defaultConfig.jsx'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <h1>Chatbot Application</h1>
      <p>Click the button below to start chatting.</p>
      <Chatbot config={defaultConfig} />
    </div>
  )
}

export default App
