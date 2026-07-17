import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";
import StatCard from "@/components/cards/StatCard";

const links = [
  {
    name: "Dashboard",
    href: "/admin/dashboard",
  },
  {
    name: "Users",
    href: "/admin/users",
  },
  {
    name: "Orders",
    href: "/admin/orders",
  },
  {
    name: "Payments",
    href: "/admin/payments",
  },
  {
    name: "Analytics",
    href: "/admin/analytics",
  },
];

export default function AdminDashboard() {
  return (
    <div className="flex">

      <Sidebar links={links} />

      <main className="flex-1">

        <Topbar />

        <div className="p-6">

          <h1 className="text-3xl font-bold mb-6">
            Admin Dashboard
          </h1>

          <div
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-6
            "
          >
            <StatCard
              title="Users"
              value={1200}
            />

            <StatCard
              title="Tailors"
              value={350}
            />

            <StatCard
              title="Orders"
              value={5800}
            />

            <StatCard
              title="Revenue"
              value="₹12,50,000"
            />
          </div>

        </div>

      </main>

    </div>
  );
}