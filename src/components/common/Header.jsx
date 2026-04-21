import { useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  Sun,
  Moon,
  ShoppingCart,
  Bell,
  ChevronDown,
  User,
  LogOut,
  Settings,
  Globe,
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";

const routeNames = {
  "/": "Dashboard",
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

function getToday() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function Header() {
  const {
    darkMode,
    toggleDark,
    language,
    toggleLanguage,
    t,
    sidebarOpen,
    toggleSidebar,
  } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  const pageName = routeNames[location.pathname] || "Page";

  return (
    <header
      className={`
        sticky top-0 z-20 h-16 flex items-center justify-between px-4 gap-3
        ${
          darkMode
            ? "bg-[#0a0f1e]/95 border-b border-blue-900/40 backdrop-blur-lg"
            : "bg-white/95 border-b border-blue-100 backdrop-blur-lg"
        }
        shadow-sm
      `}
    >
      {/* LEFT: Toggle + Page Name */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={toggleSidebar}
          className={`p-2 rounded-lg transition-colors ${darkMode ? "text-slate-400 hover:bg-blue-950 hover:text-blue-400" : "text-slate-500 hover:bg-blue-50 hover:text-blue-600"}`}
        >
          <Menu size={20} />
        </button>

        <div className="hidden sm:block min-w-0">
          <h1
            className={`font-bold text-base leading-tight truncate ${darkMode ? "text-white" : "text-slate-800"}`}
          >
            {pageName}
          </h1>
          <p
            className={`text-[11px] font-medium ${darkMode ? "text-blue-400/70" : "text-blue-500/80"}`}
          >
            {getToday()}
          </p>
        </div>
      </div>

      {/* RIGHT: Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Sale Now Button */}
        <button
          onClick={() => navigate("/sales")}
          className="
            flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2
            bg-gradient-to-r from-green-500 to-emerald-600
            hover:from-green-400 hover:to-emerald-500
            text-white font-bold text-xs sm:text-sm rounded-xl
            shadow-lg shadow-green-500/30
            transition-all duration-200 hover:scale-105 hover:shadow-green-400/40
            active:scale-95
          "
        >
          <ShoppingCart size={14} />
          <span className="hidden xs:inline">{t.saleNow}</span>
        </button>

        {/* Language Toggle */}
        <button
          onClick={toggleLanguage}
          className={`
            flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold
            border transition-all duration-200 hover:scale-105
            ${
              darkMode
                ? "border-blue-800 text-blue-300 hover:bg-blue-950 hover:border-blue-600"
                : "border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-400"
            }
          `}
        >
          <Globe size={13} />
          <span>{language === "en" ? "BN" : "EN"}</span>
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDark}
          className={`
            p-2 rounded-xl transition-all duration-200 hover:scale-105
            ${
              darkMode
                ? "bg-blue-950 text-yellow-400 hover:bg-blue-900"
                : "bg-blue-50 text-blue-600 hover:bg-blue-100"
            }
          `}
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <button
          className={`relative p-2 rounded-xl transition-all hover:scale-105 ${darkMode ? "text-slate-400 hover:bg-blue-950 hover:text-blue-400" : "text-slate-500 hover:bg-blue-50 hover:text-blue-600"}`}
        >
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full ring-2 ring-current animate-pulse" />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen((p) => !p)}
            className={`
              flex items-center gap-2 px-2.5 py-1.5 rounded-xl
              transition-all duration-200 hover:scale-105
              ${darkMode ? "hover:bg-blue-950 text-white" : "hover:bg-blue-50 text-slate-700"}
            `}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30 text-white font-bold text-sm">
              A
            </div>
            <div className="hidden md:block text-left">
              <p
                className={`text-xs font-bold leading-tight ${darkMode ? "text-white" : "text-slate-800"}`}
              >
                Admin User
              </p>
              <p
                className={`text-[10px] font-medium ${darkMode ? "text-blue-400" : "text-blue-600"}`}
              >
                Super Admin
              </p>
            </div>
            <ChevronDown
              size={13}
              className={`hidden md:block transition-transform ${profileOpen ? "rotate-180" : ""} ${darkMode ? "text-slate-500" : "text-slate-400"}`}
            />
          </button>

          {/* Dropdown */}
          {profileOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setProfileOpen(false)}
              />
              <div
                className={`
                absolute right-0 top-12 w-52 z-40 rounded-2xl shadow-2xl overflow-hidden
                ${darkMode ? "bg-[#0f172a] border border-blue-900/50" : "bg-white border border-blue-100"}
              `}
              >
                {/* User Info */}
                <div
                  className={`px-4 py-3 border-b ${darkMode ? "border-blue-900/40" : "border-blue-50"}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold">
                      A
                    </div>
                    <div>
                      <p
                        className={`font-bold text-sm ${darkMode ? "text-white" : "text-slate-800"}`}
                      >
                        Admin User
                      </p>
                      <p
                        className={`text-[11px] ${darkMode ? "text-blue-400" : "text-blue-600"}`}
                      >
                        admin@clothpos.com
                      </p>
                    </div>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-500/20 text-green-400">
                    ● Super Admin
                  </span>
                </div>

                {/* Menu Items */}
                <div className="py-2 px-2">
                  {[
                    { icon: User, label: t.profile, action: () => {} },
                    { icon: Settings, label: "Settings", action: () => {} },
                    {
                      icon: LogOut,
                      label: t.logout,
                      action: () => {},
                      danger: true,
                    },
                  ].map(({ icon: Icon, label, action, danger }) => (
                    <button
                      key={label}
                      onClick={() => {
                        action();
                        setProfileOpen(false);
                      }}
                      className={`
                        w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                        transition-colors duration-150
                        ${
                          danger
                            ? "text-red-400 hover:bg-red-500/10"
                            : darkMode
                              ? "text-slate-300 hover:bg-blue-950 hover:text-white"
                              : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                        }
                      `}
                    >
                      <Icon size={15} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
