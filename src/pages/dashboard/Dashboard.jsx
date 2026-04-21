
import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Package,
  Users,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  BarChart2,
  AlertCircle,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const stats = [
  {
    label: "Today's Sales",
    value: "৳ 1,24,500",
    change: "+12.5%",
    up: true,
    icon: ShoppingCart,
    color: "from-blue-500 to-blue-700",
    shadow: "shadow-blue-500/20",
  },
  {
    label: "Total Products",
    value: "2,348",
    change: "+5 new",
    up: true,
    icon: Package,
    color: "from-emerald-500 to-emerald-700",
    shadow: "shadow-emerald-500/20",
  },
  {
    label: "Today's Purchase",
    value: "৳ 45,200",
    change: "-3.1%",
    up: false,
    icon: TrendingDown,
    color: "from-violet-500 to-violet-700",
    shadow: "shadow-violet-500/20",
  },
  {
    label: "Total Customers",
    value: "1,087",
    change: "+28 this week",
    up: true,
    icon: Users,
    color: "from-cyan-500 to-cyan-700",
    shadow: "shadow-cyan-500/20",
  },
  {
    label: "Net Profit",
    value: "৳ 79,300",
    change: "+8.4%",
    up: true,
    icon: DollarSign,
    color: "from-green-500 to-green-700",
    shadow: "shadow-green-500/20",
  },
  {
    label: "Low Stock Items",
    value: "14",
    change: "Needs reorder",
    up: false,
    icon: AlertCircle,
    color: "from-rose-500 to-rose-700",
    shadow: "shadow-rose-500/20",
  },
];

const recentSales = [
  {
    id: "#0081",
    customer: "Rahul Khan",
    items: 3,
    total: "৳ 4,500",
    status: "Paid",
    time: "2 min ago",
  },
  {
    id: "#0080",
    customer: "Sadia Islam",
    items: 1,
    total: "৳ 1,200",
    status: "Paid",
    time: "15 min ago",
  },
  {
    id: "#0079",
    customer: "Arif Hossain",
    items: 5,
    total: "৳ 8,750",
    status: "Pending",
    time: "32 min ago",
  },
  {
    id: "#0078",
    customer: "Nadia Akter",
    items: 2,
    total: "৳ 3,300",
    status: "Paid",
    time: "1 hr ago",
  },
  {
    id: "#0077",
    customer: "Farhan Ahmed",
    items: 4,
    total: "৳ 6,100",
    status: "Return",
    time: "2 hr ago",
  },
];

const topProducts = [
  { name: "Panjabi - Royal Blue", sold: 124, stock: 45, pct: 82 },
  { name: "Saree - Silk Red", sold: 98, stock: 12, pct: 65 },
  { name: "Kurti - White Cotton", sold: 87, stock: 33, pct: 58 },
  { name: "Shirt - Oxford Blue", sold: 76, stock: 8, pct: 50 },
  { name: "T-Shirt - Black", sold: 65, stock: 60, pct: 43 },
];

export default function Dashboard() {
  const { darkMode } = useTheme();

  const card = `rounded-2xl p-5 ${darkMode ? "bg-[#0f172a] border border-blue-900/30" : "bg-white border border-blue-100"} shadow-sm`;

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div>
        <h2
          className={`text-2xl font-bold ${darkMode ? "text-white" : "text-slate-800"}`}
        >
          Good Morning, Admin! 👋
        </h2>
        <p
          className={`text-sm mt-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}
        >
          Here's what's happening with your store today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className={`${card} hover:scale-[1.01] transition-transform duration-200 cursor-default`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p
                    className={`text-xs font-semibold mb-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}
                  >
                    {s.label}
                  </p>
                  <p
                    className={`text-2xl font-bold ${darkMode ? "text-white" : "text-slate-800"}`}
                  >
                    {s.value}
                  </p>
                  <div
                    className={`flex items-center gap-1 mt-1.5 text-xs font-medium ${s.up ? "text-green-400" : "text-rose-400"}`}
                  >
                    {s.up ? (
                      <ArrowUpRight size={13} />
                    ) : (
                      <ArrowDownRight size={13} />
                    )}
                    {s.change}
                  </div>
                </div>
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg ${s.shadow}`}
                >
                  <Icon size={22} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Sales + Top Products */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Sales */}
        <div className={`xl:col-span-2 ${card}`}>
          <div className="flex items-center justify-between mb-4">
            <h3
              className={`font-bold text-base ${darkMode ? "text-white" : "text-slate-800"}`}
            >
              Recent Sales
            </h3>
            <button className="text-xs font-semibold text-blue-500 hover:text-blue-400">
              View All →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr
                  className={`text-xs font-bold ${darkMode ? "text-slate-500" : "text-slate-400"}`}
                >
                  <th className="pb-3 text-left">Invoice</th>
                  <th className="pb-3 text-left">Customer</th>
                  <th className="pb-3 text-center hidden sm:table-cell">
                    Items
                  </th>
                  <th className="pb-3 text-right">Total</th>
                  <th className="pb-3 text-center hidden md:table-cell">
                    Status
                  </th>
                  <th className="pb-3 text-right hidden lg:table-cell">Time</th>
                </tr>
              </thead>
              <tbody className="space-y-1">
                {recentSales.map((sale, i) => (
                  <tr
                    key={i}
                    className={`border-t ${darkMode ? "border-blue-900/30" : "border-slate-100"}`}
                  >
                    <td
                      className={`py-3 font-bold text-xs ${darkMode ? "text-blue-400" : "text-blue-600"}`}
                    >
                      {sale.id}
                    </td>
                    <td
                      className={`py-3 font-medium text-xs ${darkMode ? "text-slate-300" : "text-slate-700"}`}
                    >
                      {sale.customer}
                    </td>
                    <td
                      className={`py-3 text-center hidden sm:table-cell text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}
                    >
                      {sale.items}
                    </td>
                    <td
                      className={`py-3 text-right font-bold text-xs ${darkMode ? "text-white" : "text-slate-800"}`}
                    >
                      {sale.total}
                    </td>
                    <td className="py-3 text-center hidden md:table-cell">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold
                        ${
                          sale.status === "Paid"
                            ? "bg-green-500/15 text-green-400"
                            : sale.status === "Pending"
                              ? "bg-amber-500/15 text-amber-400"
                              : "bg-rose-500/15 text-rose-400"
                        }`}
                      >
                        {sale.status}
                      </span>
                    </td>
                    <td
                      className={`py-3 text-right hidden lg:table-cell text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}
                    >
                      {sale.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className={card}>
          <div className="flex items-center justify-between mb-4">
            <h3
              className={`font-bold text-base ${darkMode ? "text-white" : "text-slate-800"}`}
            >
              Top Products
            </h3>
            <BarChart2 size={16} className="text-blue-400" />
          </div>
          <div className="space-y-4">
            {topProducts.map((p, i) => (
              <div key={i}>
                <div className="flex items-start justify-between mb-1.5">
                  <div>
                    <p
                      className={`text-xs font-semibold leading-tight ${darkMode ? "text-slate-200" : "text-slate-700"}`}
                    >
                      {p.name}
                    </p>
                    <p
                      className={`text-[10px] mt-0.5 ${darkMode ? "text-slate-500" : "text-slate-400"}`}
                    >
                      Sold: {p.sold} · Stock: {p.stock}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-bold ${darkMode ? "text-blue-400" : "text-blue-600"}`}
                  >
                    {p.pct}%
                  </span>
                </div>
                <div
                  className={`w-full h-1.5 rounded-full ${darkMode ? "bg-blue-950" : "bg-blue-100"}`}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-700"
                    style={{ width: `${p.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
