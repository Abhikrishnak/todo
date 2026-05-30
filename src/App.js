import logo from './logo.svg';
import './App.css';
import { Counter } from './component/Counter';
import { Tasks } from './component/Tasks';
import { Card } from './component/Card';
import { Navbar } from './component/Navbar';
import { BrowserRouter, Routes } from 'react-router-dom';
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header>
            <Navbar/>
          </header>
        <main>
          <Routes>
            <Route path="/" element={<Tasks/>} />
            <Route path="/about" element={<About/>} />
          </Routes>
          <Tasks/>
          
        </main>
        

      </div>
    </BrowserRouter>  
  );
}

export default App;
