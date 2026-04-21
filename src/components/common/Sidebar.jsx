import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  AlertTriangle,
  PackagePlus,
  Package,
  BarChart2,
  ShoppingCart,
  FileText,
  Users,
  RotateCcw,
  Layers,
  ShoppingBag,
  Truck,
  RefreshCw,
  Archive,
  ArrowLeftRight,
  SlidersHorizontal,
  ClipboardList,
  Wallet,
  PieChart,
  FileCheck,
  FilePlus,
  Landmark,
  BookOpen,
  CreditCard,
  DollarSign,
  TrendingDown,
  HeadphonesIcon,
  X,
  ChevronDown,
  ChevronRight,
  Store,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const modules = (t) => [
  {
    key: "home",
    label: t.home,
    icon: LayoutDashboard,
    color: "text-blue-400",
    links: [
      { to: "/", label: t.dashboard, icon: LayoutDashboard },
      { to: "/profit-loss", label: t.profitLoss, icon: TrendingUp },
      { to: "/store-stock", label: t.storeStock, icon: AlertTriangle },
    ],
  },
  {
    key: "product",
    label: t.product,
    icon: Package,
    color: "text-emerald-400",
    links: [
      { to: "/add-product", label: t.addProduct, icon: PackagePlus },
      { to: "/products", label: t.products, icon: Package },
      { to: "/product-report", label: t.productReport, icon: BarChart2 },
    ],
  },
  {
    key: "sale",
    label: t.sale,
    icon: ShoppingCart,
    color: "text-green-400",
    links: [
      { to: "/sales", label: t.sales, icon: ShoppingCart },
      { to: "/sale-report", label: t.saleReport, icon: FileText },
      { to: "/customer-sale-report", label: t.customerSaleReport, icon: Users },
      { to: "/sale-return", label: t.saleReturn, icon: RotateCcw },
      { to: "/bulk-sale", label: t.bulkSale, icon: Layers },
    ],
  },
  {
    key: "purchase",
    label: t.purchaseModule,
    icon: ShoppingBag,
    color: "text-violet-400",
    links: [
      { to: "/purchase", label: t.purchase, icon: ShoppingBag },
      { to: "/purchase-report", label: t.purchaseReport, icon: FileText },
      { to: "/supplier-reports", label: t.supplierReports, icon: Truck },
      { to: "/purchase-return", label: t.purchaseReturn, icon: RefreshCw },
      { to: "/bulk-purchase", label: t.bulkPurchase, icon: Archive },
    ],
  },
  {
    key: "stock",
    label: t.stock,
    icon: ArrowLeftRight,
    color: "text-amber-400",
    links: [
      { to: "/transfer-stock", label: t.transferStock, icon: ArrowLeftRight },
      {
        to: "/stock-adjustment",
        label: t.stockAdjustment,
        icon: SlidersHorizontal,
      },
      { to: "/stock-report", label: t.stockReport, icon: ClipboardList },
    ],
  },
  {
    key: "expense",
    label: t.expense,
    icon: Wallet,
    color: "text-rose-400",
    links: [
      { to: "/new-expense", label: t.newExpense, icon: Wallet },
      { to: "/expense-report", label: t.expenseReport, icon: PieChart },
    ],
  },
  {
    key: "quotation",
    label: t.quotation,
    icon: FileCheck,
    color: "text-cyan-400",
    links: [
      { to: "/new-quotation", label: t.newQuotation, icon: FilePlus },
      { to: "/quotation-report", label: t.quotationReport, icon: FileCheck },
    ],
  },
  {
    key: "bank",
    label: t.bankTransaction,
    icon: Landmark,
    color: "text-sky-400",
    links: [
      { to: "/create-bank", label: t.createBank, icon: Landmark },
      { to: "/bank-report", label: t.bankReport, icon: BarChart2 },
    ],
  },
  {
    key: "cashbook",
    label: t.cashBook,
    icon: BookOpen,
    color: "text-teal-400",
    links: [
      { to: "/cash-flow", label: t.cashFlowReport, icon: CreditCard },
      { to: "/incoming-cash", label: t.incomingCash, icon: DollarSign },
      { to: "/outgoing-cash", label: t.outgoingCash, icon: TrendingDown },
    ],
  },
  {
    key: "support",
    label: t.customerSupport,
    icon: HeadphonesIcon,
    color: "text-pink-400",
    links: [
      {
        to: "/customer-support",
        label: t.customerSupport,
        icon: HeadphonesIcon,
      },
    ],
  },
];

export default function Sidebar() {
  const { darkMode, t, sidebarOpen, toggleSidebar } = useTheme();
  const [openModules, setOpenModules] = useState({ home: true, sale: false });

  const toggleModule = (key) => {
    setOpenModules((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allModules = modules(t);

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-30 h-full flex flex-col
          ${sidebarOpen ? "w-64" : "w-0 lg:w-16"}
          overflow-hidden
          transition-all duration-300 ease-in-out
          ${
            darkMode
              ? "bg-[#0a0f1e] border-r border-blue-900/40"
              : "bg-white border-r border-blue-100"
          }
          shadow-2xl
        `}
      >
        {/* Logo */}
        <div
          className={`flex items-center gap-3 px-4 py-4 border-b ${darkMode ? "border-blue-900/40" : "border-blue-100"} shrink-0`}
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
            <Store size={18} className="text-white" />
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <p
                className={`font-bold text-sm leading-tight ${darkMode ? "text-white" : "text-slate-800"}`}
              >
                ClothPOS
              </p>
              <p
                className={`text-[10px] font-medium ${darkMode ? "text-blue-400" : "text-blue-600"}`}
              >
                Clothing Management
              </p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
          {allModules.map((mod) => {
            const ModIcon = mod.icon;
            const isOpen = openModules[mod.key];

            return (
              <div key={mod.key}>
                {/* Module Header */}
                <button
                  onClick={() => toggleModule(mod.key)}
                  className={`
                    w-full flex items-center justify-between px-3 py-2.5 rounded-xl
                    font-semibold text-xs tracking-wide
                    transition-all duration-200 group
                    ${
                      darkMode
                        ? "text-slate-300 hover:bg-blue-950/60 hover:text-white"
                        : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                    }
                  `}
                >
                  <div className="flex items-center gap-2.5">
                    <ModIcon size={16} className={mod.color} />
                    {sidebarOpen && <span>{mod.label}</span>}
                  </div>
                  {sidebarOpen &&
                    (isOpen ? (
                      <ChevronDown size={13} className="opacity-60" />
                    ) : (
                      <ChevronRight size={13} className="opacity-60" />
                    ))}
                </button>

                {/* Links */}
                {isOpen && sidebarOpen && (
                  <div className="ml-3 pl-3 border-l border-blue-500/20 mt-0.5 space-y-0.5">
                    {mod.links.map((link) => {
                      const LinkIcon = link.icon;
                      return (
                        <NavLink
                          key={link.to}
                          to={link.to}
                          end={link.to === "/"}
                          className={({ isActive }) =>
                            `nav-link text-[13px] ${isActive ? "active" : darkMode ? "text-slate-400" : "text-slate-500"}`
                          }
                        >
                          <LinkIcon size={14} className="shrink-0" />
                          <span>{link.label}</span>
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Version */}
        {sidebarOpen && (
          <div
            className={`px-4 py-3 border-t text-[10px] font-medium ${darkMode ? "border-blue-900/40 text-blue-900" : "border-blue-100 text-blue-300"}`}
          >
            ClothPOS v1.0.0 • 2025
          </div>
        )}
      </aside>
    </>
  );
}
