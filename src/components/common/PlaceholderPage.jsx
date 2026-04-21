
import { useLocation } from "react-router-dom";
import { Construction } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const routeNames = {
  "/profit-loss": "Profit & Loss",
  "/store-stock": "Store Stock Alert",
  "/add-product": "Add Product",
  "/products": "Products",
  "/product-report": "Product Report",
  "/sales": "Sales",
  "/sale-report": "Sale Report",
  "/customer-sale-report": "Customer Sale Report",
  "/sale-return": "Sale Return",
  "/bulk-sale": "Bulk Sale",
  "/purchase": "Purchase",
  "/purchase-report": "Purchase Report",
  "/supplier-reports": "Supplier Reports",
  "/purchase-return": "Purchase Return",
  "/bulk-purchase": "Bulk Purchase",
  "/transfer-stock": "Transfer Stock",
  "/stock-adjustment": "Stock Adjustment",
  "/stock-report": "Stock Report",
  "/new-expense": "New Expense",
  "/expense-report": "Expense Report",
  "/new-quotation": "New Quotation",
  "/quotation-report": "Quotation Report",
  "/create-bank": "Create New Bank",
  "/bank-report": "Bank Report",
  "/cash-flow": "Cash Flow Report",
  "/incoming-cash": "Incoming Cash Report",
  "/outgoing-cash": "Outgoing Cash Report",
  "/customer-support": "Customer Support",
};

export default function PlaceholderPage() {
  const { darkMode } = useTheme();
  const location = useLocation();
  const name = routeNames[location.pathname] || "Page";

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-[60vh] rounded-2xl border
      ${darkMode ? "bg-[#0f172a] border-blue-900/30" : "bg-white border-blue-100"}`}
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-xl shadow-blue-500/30 mb-5">
        <Construction size={30} className="text-white" />
      </div>
      <h2
        className={`text-2xl font-bold mb-2 ${darkMode ? "text-white" : "text-slate-800"}`}
      >
        {name}
      </h2>
      <p
        className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}
      >
        This module is under construction. Coming soon!
      </p>
    </div>
  );
}
