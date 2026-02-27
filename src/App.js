import logo from './logo.svg';
import './App.css';
import { Pricompo } from './components/Pricompo';


function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.

          Learn React
        </p>
        <Pricompo />
      </header>

    </div >
  );
}

export default App;
