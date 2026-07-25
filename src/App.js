import { Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './component/Login';
import Home from './component/Home';
import Cart from './component/Cart';

function App() {
  return (
    <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/Home" element={<Home/>}/>
        <Route path="/Cart" element={<Cart/>}/>
    </Routes>
  );
}

export default App;
