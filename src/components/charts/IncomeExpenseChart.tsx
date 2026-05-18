import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

interface IncomeExpenseChartProps {
  data: Array<{
    date: string
    income: number
    expenses: number
  }>
}

export default function IncomeExpenseChart({ data }: IncomeExpenseChartProps) {
  return (
    <ResponsiveContainer width="100%" height={256}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2e2e2e" />
        <XAxis
          dataKey="date"
          stroke="#8a8a87"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#8a8a87"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `€${value}`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #2e2e2e',
            borderRadius: '10px',
          }}
          itemStyle={{ color: '#f0f0ef' }}
        />
        <Area
          type="monotone"
          dataKey="income"
          stroke="#22c55e"
          fill="#22c55e"
          fillOpacity={0.2}
          name="Entrate"
        />
        <Area
          type="monotone"
          dataKey="expenses"
          stroke="#ef4444"
          fill="#ef4444"
          fillOpacity={0.2}
          name="Spese"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
