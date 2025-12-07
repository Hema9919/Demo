import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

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
import Budget from "./pages/Budget";
import OrderCustomer from "./pages/OrderCustomer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clients"
          element={
            <ProtectedRoute>
              <CustomersSuppliers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user"
          element={
            <ProtectedRoute>
              <Users />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store"
          element={
            <ProtectedRoute>
              <Store />
            </ProtectedRoute>
          }
        />
        <Route
          path="/delivery-permit"
          element={
            <ProtectedRoute>
              <DeliveryPermit />
            </ProtectedRoute>
          }
        />
        <Route
          path="/production"
          element={
            <ProtectedRoute>
              <Production />
            </ProtectedRoute>
          }
        />
        <Route
          path="/operation"
          element={
            <ProtectedRoute>
              <OperationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cash"
          element={
            <ProtectedRoute>
              <Safe />
            </ProtectedRoute>
          }
        />
        <Route
          path="/debt"
          element={
            <ProtectedRoute>
              <Dept />
            </ProtectedRoute>
          }
        />
        <Route
          path="/statement"
          element={
            <ProtectedRoute>
              <Statement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notefication"
          element={
            <ProtectedRoute>
              <NoteficationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/networks"
          element={
            <ProtectedRoute>
              <CachPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/classificationreport"
          element={
            <ProtectedRoute>
              <ClassificationReport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/budget"
          element={
            <ProtectedRoute>
              <Budget />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrderCustomer />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
