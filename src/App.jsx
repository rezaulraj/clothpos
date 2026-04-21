import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./index.css";
import Layout from "./layout/Layout";
import Dashboard from "./pages/dashboard/Dashboard";
import PlaceholderPage from "./components/common/PlaceholderPage";
import { ThemeProvider } from "./context/ThemeContext";

const pages = [
  "/profit-loss",
  "/store-stock",
  "/add-product",
  "/products",
  "/product-report",
  "/sales",
  "/sale-report",
  "/customer-sale-report",
  "/sale-return",
  "/bulk-sale",
  "/purchase",
  "/purchase-report",
  "/supplier-reports",
  "/purchase-return",
  "/bulk-purchase",
  "/transfer-stock",
  "/stock-adjustment",
  "/stock-report",
  "/new-expense",
  "/expense-report",
  "/new-quotation",
  "/quotation-report",
  "/create-bank",
  "/bank-report",
  "/cash-flow",
  "/incoming-cash",
  "/outgoing-cash",
  "/customer-support",
];

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            {pages.map((p) => (
              <Route key={p} path={p} element={<PlaceholderPage />} />
            ))}
          </Route>
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
