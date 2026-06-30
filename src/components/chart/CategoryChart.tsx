import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinanceContext } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import './CategoryChart.css';

export function CategoryChart() {
  const { despesasPorCategoria } = useFinanceContext();

  const chartData = despesasPorCategoria
    .filter((d) => d.amount > 0)
    .map((d) => ({
      name: d.label,
      value: d.amount,
      color: d.color,
    }));

  return (
    <div className="category-chart">
      <h2 className="category-chart__title">Despesas por Categoria</h2>

      {chartData.length === 0 ? (
        <p className="category-chart__empty">
          Nenhuma despesa registrada ainda.
        </p>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={95}
                paddingAngle={3}
                strokeWidth={0}
              >
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
                  fontSize: '0.875rem',
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="category-chart__legend">
            {chartData.map((entry) => (
              <div key={entry.name} className="category-chart__legend-item">
                <span
                  className="category-chart__legend-dot"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="category-chart__legend-label">{entry.name}</span>
                <span className="category-chart__legend-value">
                  {formatCurrency(entry.value)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
