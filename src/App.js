import './App.css';
import Statistics from './components/Statistics/Statistics';
import FriendList from './components/Friends/Friends';
import data from "./data.json"
import frends from "./friends.json"

function App() {
  return (
    <>
    <Statistics props={data}/>
    <FriendList props={frends}/>
    </>
  );
}

export default App;