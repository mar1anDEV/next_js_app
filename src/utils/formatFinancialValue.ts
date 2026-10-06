export function formatMoney(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    notation: 'compact',
    compactDisplay: 'short'
  }).format(amount);
}



export function getNetProfit(revenue: number, budget: number): number {
  const net_profit = revenue - budget
  return net_profit;
}

export function getNetMargin(net_profit: number, revenue: number): number {
  const net_margin = (net_profit / revenue) * 100
  return net_margin
}

