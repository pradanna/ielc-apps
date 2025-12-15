import { ArrowDown, ArrowUp, ChevronDown, LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type ColorVariant = 'blue' | 'green' | 'red' | 'orange' | 'purple' | 'gray'
export type TimeRange = 'today' | 'week' | 'month'

interface StatsCardProps {
  title: string
  value: string
  icon: LucideIcon
  color?: ColorVariant
  trend?: {
    value: number // misal: 12 (persen)
    label: string // misal: "vs last week"
    positive: boolean // true = naik (hijau), false = turun (merah)
  }
  onFilterChange?: (range: TimeRange) => void
}

const colorStyle: Record<ColorVariant, string> = {
  blue: 'bg-blue-300',
  green: 'bg-green-300',
  red: 'bg-red-300',
  orange: 'bg-orange-300',
  purple: 'bg-purple-300',
  gray: 'bg-gray-300',
}

export function StatsCard({
  title,
  value,
  icon: Icon,
  trend,
  color = 'gray',
  onFilterChange,
}: StatsCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className={cn('text-sm font-medium text-gray-500')}>{title}</h3>

        <div className={cn(colorStyle[color], 'rounded-md p-2')}>
          <Icon className="h-4 w-4 text-gray-700" />
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <span className="text-2xl font-bold text-gray-900">{value}</span>

          {trend && (
            <div className="mt-1 flex items-center text-xs">
              {trend.positive ? (
                <ArrowUp className="mr-1 h-3 w-3 text-green-600" />
              ) : (
                <ArrowDown className="mr-1 h-3 w-3 text-red-600" />
              )}
              <span
                className={cn(
                  'font-medium',
                  trend.positive ? 'text-green-600' : 'text-red-600'
                )}
              >
                {trend.value}%
              </span>
              <span className="ml-1 text-gray-500">{trend.label}</span>
            </div>
          )}
        </div>
        {onFilterChange && (
          <div className="relative flex items-center rounded-sm border border-gray-200 p-1">
            <select
              className="cursor-pointer appearance-none bg-transparent pr-4 text-xs font-semibold text-gray-400 outline-none hover:text-gray-600"
              onChange={(e) => onFilterChange(e.target.value as TimeRange)}
              defaultValue="month"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
            {/* Icon panah kecil manual agar styling konsisten */}
            <ChevronDown className="pointer-events-none absolute top-1/2 right-1 h-3 w-3 -translate-y-1/2 text-gray-400" />
          </div>
        )}
      </div>
    </div>
  )
}
