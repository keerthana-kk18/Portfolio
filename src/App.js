import About from './About';
import logo from './logo.svg';
import Profile from './Profile';
import Mainpage from './Mainpage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Projects from './Projects';
import Contact from './Contact';

function App() {
  return (
    <div className="App">
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Mainpage/>}></Route>
      <Route path='/' element={<Profile/>}></Route>
      <Route path='/' element={<About/>}></Route>
      <Route path='/' element={<Projects/>}></Route>
      <Route path='/' element={<Contact/>}></Route>
    </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
