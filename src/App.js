import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CustomersSuppliers from "./pages/CustomersSuppliers";
import Users from "./pages/Users";
import Store from "./pages/Store";
import DeliveryPermit from "./pages/DeliveryPermit";
import Production from "./pages/Production";
import OperationPage from "./pages/OperationPage";
import Safe from "./pages/Safe";
import Dept from "./pages/Dept";
import Statement from "./pages/Statement";
import NoteficationPage from "./pages/NoteficationPage";
import LoginPage from "./pages/LoginPage";
import ClassificationReport from "./pages/Classification report/ClassificationReport";
import CachPage from "./pages/CachPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/clients" element={<CustomersSuppliers />} />
        <Route path="/user" element={<Users />} />
        <Route path="/store" element={<Store />} />
        <Route path="/delivery-permit" element={<DeliveryPermit />} />
        <Route path="/production" element={<Production />} />
        <Route path="/operation" element={<OperationPage />} />
        <Route path="/cash" element={<Safe />} />
        <Route path="/debt" element={<Dept />} />
        <Route path="/statement" element={<Statement />} />
        <Route path="/notefication" element={<NoteficationPage />} />
        <Route path="/networks" element={<CachPage />} />
        <Route
          path="/classificationreport"
          element={<ClassificationReport />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
