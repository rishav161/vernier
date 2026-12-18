import React, { useMemo, useState } from "react";

interface Order {
  id: string;
  customer: string;
  status: "Paid" | "Pending" | "Failed";
  amount: number;
  date: string;
}

const SAMPLE_ORDERS: Order[] = [
  { id: "ORD-1042", customer: "Aria Chen", status: "Paid", amount: 249.0, date: "2026-12-16" },
  { id: "ORD-1041", customer: "Marcus Vance", status: "Pending", amount: 89.5, date: "2026-12-15" },
  { id: "ORD-1040", customer: "Nadia Al-Mansoor", status: "Failed", amount: 420.0, date: "2026-12-14" },
  { id: "ORD-1039", customer: "Liam O'Connor", status: "Paid", amount: 129.0, date: "2026-12-13" },
];

export function ResponsiveOrdersTable() {
  const [query, setQuery] = useState("");
  const [sortAsc, setSortAsc] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_ORDERS.filter(
      (o) => o.customer.toLowerCase().includes(q) || o.id.toLowerCase().includes(q)
    ).sort((a, b) => (sortAsc ? a.amount - b.amount : b.amount - a.amount));
  }, [query, sortAsc]);

  return (
    <section aria-label="Recent orders" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="sr-only" htmlFor="order-search">Search orders</label>
        <input
          id="order-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search customer or order ID..."
          className="h-10 w-full rounded-md border border-slate-300 px-3 text-base sm:max-w-xs sm:text-sm"
        />
        <div className="flex items-center justify-between gap-3">
          <span aria-live="polite" className="text-xs text-slate-500 tabular-nums">
            Showing {filtered.length} of {SAMPLE_ORDERS.length} orders
          </span>
          <button
            type="button"
            onClick={() => setSortAsc((prev) => !prev)}
            className="inline-flex min-h-11 items-center rounded-md border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 md:hidden"
          >
            Sort: Amount {sortAsc ? "↑" : "↓"}
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center">
          <p className="text-sm font-medium text-slate-900">No matching orders</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 min-h-11 rounded-md bg-slate-900 px-4 py-2 text-xs font-medium text-white"
          >
            Clear search
          </button>
        </div>
      ) : (
        <>
          {/* Mobile Card View (< 768px) */}
          <ul className="space-y-3 md:hidden">
            {filtered.map((order) => (
              <li key={order.id} className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-slate-700">{order.id}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium">
                    {order.status}
                  </span>
                </div>
                <p className="mt-1 font-medium text-slate-900">{order.customer}</p>
                <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
                  <span>{order.date}</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    ${order.amount.toFixed(2)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {/* Desktop Table View (>= 768px) */}
          <div className="hidden overflow-x-auto rounded-lg border border-slate-200 bg-white md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th scope="col" className="px-4 py-3">Order</th>
                  <th scope="col" className="px-4 py-3">Customer</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                  <th scope="col" className="px-4 py-3">Date</th>
                  <th
                    scope="col"
                    aria-sort={sortAsc ? "ascending" : "descending"}
                    className="px-4 py-3 text-right"
                  >
                    <button
                      type="button"
                      onClick={() => setSortAsc((prev) => !prev)}
                      className="inline-flex items-center gap-1 font-semibold hover:text-slate-900"
                    >
                      Amount {sortAsc ? "↑" : "↓"}
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs">{order.id}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{order.customer}</td>
                    <td className="px-4 py-3">{order.status}</td>
                    <td className="px-4 py-3 text-slate-600 tabular-nums">{order.date}</td>
                    <td className="px-4 py-3 text-right font-medium tabular-nums">
                      ${order.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
