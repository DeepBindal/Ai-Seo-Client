import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Payments from "./pages/Payments";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Home from "./pages/Home";
import ProductDescription from "./pages/ProductDescription";
import Order from "./pages/Order";
import OrderDetails from "./pages/OrderDetails";
import UrlBulk from "./pages/UrlBulk";
import { Toaster } from "react-hot-toast";
import Bulk from "./pages/Bulk";
import Autopilot from "./pages/Autopilot";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/payments" element={<Payments />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bulk-alt" element={<Products />} />
        <Route path="/bulk-url" element={<UrlBulk />} />
        <Route path="/orders" element={<Order />} />
        <Route path="/orders/:id" element={<OrderDetails />} />
        <Route path="/bulk" element={<Bulk />} />
        <Route path="/" element={<Home />} />
        <Route path="/autopilot" element={<Autopilot />} />
      </Routes>
      <Toaster
        position="top-right"
        reverseOrder={true}
        toastOptions={{
          style: {
            fontSize: "18px",
            padding: "16px 24px",
            minWidth: "300px",
            borderRadius: "8px",
          },
        }}
      />
    </Router>
  );
};

export default App;
