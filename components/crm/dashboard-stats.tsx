'use client'
import { Users, DollarSign, MousePointerClick, Activity } from 'lucide-react'
import { StatsCard, TimeRange } from './stats-card'
import { useState } from 'react'

export function DashboardStats() {
  // Nanti data ini bisa di-pass dari props (hasil fetch database)
  const [leadsValue, setLeadsValue] = useState('15')
  const [leadsTrend, setLeadsTrend] = useState(12)

  // Fungsi Logic saat filter berubah
  const handleLeadsFilter = (range: TimeRange) => {
    console.log('Filter changed to:', range)

    // Simulasi ganti data (Logic Fetching disini)
    if (range === 'today') {
      setLeadsValue('2')
      setLeadsTrend(0)
    } else if (range === 'week') {
      setLeadsValue('15')
      setLeadsTrend(12)
    } else {
      setLeadsValue('45')
      setLeadsTrend(8)
    }
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div>
        <p className="mb-2 font-bold text-black">Leads Campus Solo</p>
        <div className="grid gap-4 md:grid-cols-2">
          <StatsCard
            color="red"
            title="Total Leads"
            value="15"
            icon={Users}
            onFilterChange={handleLeadsFilter}
            trend={{ value: 12, label: 'vs last month', positive: true }}
          />
          <StatsCard
            color="red"
            title="Total Joins"
            value="2"
            icon={DollarSign}
            onFilterChange={handleLeadsFilter}
            trend={{ value: 4, label: 'vs last week', positive: true }}
          />
        </div>
      </div>

      <div className="">
        <p className="mb-2 font-bold text-black">Leads Campus Semarang</p>
        <div className="grid gap-4 md:grid-cols-2">
          <StatsCard
            color="blue"
            title="Total Leads"
            value="3.2%"
            icon={MousePointerClick}
            onFilterChange={handleLeadsFilter}
            trend={{ value: 2, label: 'vs last month', positive: false }}
          />
          <StatsCard
            color="blue"
            title="Total Joins"
            value="573"
            icon={Activity}
            onFilterChange={handleLeadsFilter}
            trend={{ value: 8, label: 'vs last month', positive: true }}
          />
        </div>
      </div>
    </div>
  )
}
