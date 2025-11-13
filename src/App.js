import './App.css';
import Movies from './Movies';
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Moviedetails from './Moviedetails';

function App() {
  return (
    <div className="App">
      {/* <Movies/> */}
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Movies/>}></Route>
        <Route path='/details/:id' element={<Moviedetails/>}></Route>
      </Routes>
      </BrowserRouter>      
    </div>
  );
}

export default App;
