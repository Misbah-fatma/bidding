import "./App.css"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ContractsPage from "./components/ContractTable";
import AddContract from "./components/AddContract";
import Login from "./components/Login";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ContractsPage />} />
        <Route path="/add-contract" element={<AddContract />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
