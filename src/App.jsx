import "./App.css";
import ActivityCard from "./components/ActivityCard";
import GetProfiles from "./components/GetProfiles";
import SectionBar from "./components/SectionBar";
import SectionCard from "./components/SectionCard";

function App() {
  return (
    <>
      <div>
        <h1 className="app-title">Welcome to MeBook</h1>
        <SectionBar />
        <GetProfiles />
      </div>
    </>
  );
}
export default App;
