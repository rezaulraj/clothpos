import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export const translations = {
  en: {
    saleNow: "Sale Now",
    dashboard: "Dashboard",
    profitLoss: "Profit & Loss",
    storeStock: "Store Stock Alert",
    addProduct: "Add Product",
    products: "Products",
    productReport: "Product Report",
    sales: "Sales",
    saleReport: "Sale Report",
    customerSaleReport: "Customer Sale Report",
    saleReturn: "Sale Return",
    bulkSale: "Bulk Sale",
    purchase: "Purchase",
    purchaseReport: "Purchase Report",
    supplierReports: "Supplier Reports",
    purchaseReturn: "Purchase Return",
    bulkPurchase: "Bulk Purchase",
    transferStock: "Transfer Stock",
    stockAdjustment: "Stock Adjustment",
    stockReport: "Stock Report",
    newExpense: "New Expense",
    expenseReport: "Expense Report",
    newQuotation: "New Quotation",
    quotationReport: "Quotation Report",
    createBank: "Create New Bank",
    bankReport: "Bank Report",
    cashFlowReport: "Cash Flow Report",
    incomingCash: "Incoming Cash Report",
    outgoingCash: "Outgoing Cash Report",
    home: "Home",
    product: "Product",
    sale: "Sale",
    purchaseModule: "Purchase",
    stock: "Stock",
    expense: "Expense",
    quotation: "Quotation",
    bankTransaction: "Bank Transaction",
    cashBook: "Cash Book",
    customerSupport: "Customer Support",
    logout: "Logout",
    profile: "Profile",
    language: "EN",
  },
  bn: {
    saleNow: "এখনই বিক্রি",
    dashboard: "ড্যাশবোর্ড",
    profitLoss: "লাভ ও ক্ষতি",
    storeStock: "স্টোর স্টক সতর্কতা",
    addProduct: "পণ্য যোগ করুন",
    products: "পণ্যসমূহ",
    productReport: "পণ্য রিপোর্ট",
    sales: "বিক্রয়",
    saleReport: "বিক্রয় রিপোর্ট",
    customerSaleReport: "গ্রাহক বিক্রয় রিপোর্ট",
    saleReturn: "বিক্রয় ফেরত",
    bulkSale: "বাল্ক বিক্রয়",
    purchase: "ক্রয়",
    purchaseReport: "ক্রয় রিপোর্ট",
    supplierReports: "সরবরাহকারী রিপোর্ট",
    purchaseReturn: "ক্রয় ফেরত",
    bulkPurchase: "বাল্ক ক্রয়",
    transferStock: "স্টক স্থানান্তর",
    stockAdjustment: "স্টক সমন্বয়",
    stockReport: "স্টক রিপোর্ট",
    newExpense: "নতুন ব্যয়",
    expenseReport: "ব্যয় রিপোর্ট",
    newQuotation: "নতুন উদ্ধৃতি",
    quotationReport: "উদ্ধৃতি রিপোর্ট",
    createBank: "নতুন ব্যাংক তৈরি",
    bankReport: "ব্যাংক রিপোর্ট",
    cashFlowReport: "নগদ প্রবাহ রিপোর্ট",
    incomingCash: "আগত নগদ রিপোর্ট",
    outgoingCash: "বহির্গামী নগদ রিপোর্ট",
    home: "হোম",
    product: "পণ্য",
    sale: "বিক্রয়",
    purchaseModule: "ক্রয়",
    stock: "স্টক",
    expense: "ব্যয়",
    quotation: "উদ্ধৃতি",
    bankTransaction: "ব্যাংক লেনদেন",
    cashBook: "ক্যাশ বই",
    customerSupport: "গ্রাহক সেবা",
    logout: "লগআউট",
    profile: "প্রোফাইল",
    language: "বাং",
  },
};

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState("en");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const t = translations[language];

  const toggleDark = () => setDarkMode((d) => !d);
  const toggleLanguage = () => setLanguage((l) => (l === "en" ? "bn" : "en"));
  const toggleSidebar = () => setSidebarOpen((s) => !s);

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleDark,
        language,
        toggleLanguage,
        t,
        sidebarOpen,
        toggleSidebar,
      }}
    >
      <div className={darkMode ? "dark" : ""} style={{ height: "100%" }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  return useContext(ThemeContext);
}
