import MonacoContent from "./components/MonacoContent";
import "./App.css"; // Removed because the file does not exist
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MonacoDetail from "./components/MonacoDetail";
import MonacoEdit from "./components/MonacoEdit";

function App() {
  return (
    <>
      <div className="container">
        <h3> this is App</h3>

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MonacoContent />} />
            <Route path="/detail/:id" element={<MonacoDetail />} />
            <Route path="/edit/:id" element={<MonacoEdit />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
