import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";

const links = [
  { name: "Dashboard", href: "/admin/dashboard" },
  { name: "Users", href: "/admin/users" },
  { name: "Orders", href: "/admin/orders" },
  { name: "Payments", href: "/admin/payments" },
  { name: "Analytics", href: "/admin/analytics" },
];

export default function AdminOrders() {
  return (
    <div className="flex">
      <Sidebar links={links} />

      <main className="flex-1">
        <Topbar />

        <div className="p-6">

          <h1 className="text-3xl font-bold mb-6">
            All Orders
          </h1>

          <table className="w-full border">

            <thead>
              <tr>
                <th className="border p-3">
                  Customer
                </th>

                <th className="border p-3">
                  Tailor
                </th>

                <th className="border p-3">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="border p-3">
                  Ayush
                </td>

                <td className="border p-3">
                  Rahul Tailors
                </td>

                <td className="border p-3 text-green-600">
                  Completed
                </td>
              </tr>
            </tbody>

          </table>

        </div>
      </main>
    </div>
  );
}