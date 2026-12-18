import "./App.css";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import SearchField from "./components/SearchField";

function App() {
  return (
    <div>
      <div className="flex h-[calc(100vh_-_550px)] w-full flex-col justify-between bg-nordic sm:h-[calc(100vh_-_400px)]">
        <SearchBar />
        <SearchField />
      </div>
      <Footer />
    </div>
  );
}

export default App;
