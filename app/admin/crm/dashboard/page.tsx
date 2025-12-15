import { DashboardStats } from '@/components/crm/dashboard-stats'

export default function CrmDashboardPage() {
  return (
    <div className="space-y-8">
      <DashboardStats />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl bg-white p-6 shadow-sm">
          {/* Component <OverviewChart /> */}
          <h3 className="font-semibold">Revenue Overview</h3>
          <div className="mt-4 flex h-75 items-center justify-center rounded bg-gray-50">
            Chart Area
          </div>
        </div>
        <div className="col-span-3 rounded-xl bg-white p-6 shadow-sm">
          {/* Component <RecentSales /> */}
          <h3 className="font-semibold">Recent Leads</h3>
          <div className="mt-4 flex h-75 items-center justify-center rounded bg-gray-50">
            List Area
          </div>
        </div>
      </div>
    </div>
  )
}
