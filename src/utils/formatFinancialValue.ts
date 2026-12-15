/**
 * Formats a number in short notation, e.g. `165000000` → `165M`.
 * @returns `{ withSuffix: "165M", numeric: "165" }`
 */
export function formatMoney(amount:number) {
  const parts = new Intl.NumberFormat(
    "en-US",{
      style : "decimal",
      notation: 'compact',
      compactDisplay:'short',
      maximumFractionDigits : 1
    }
  ).formatToParts(amount)

    const suffix = parts.find((s)=> s.type === 'compact')?.value ?? ''

    const numeric = parts.filter((n) => n.type !== 'compact').map((n)=> n.value).join('')

    return {withSuffix: numeric+suffix,numeric}
}



/**
 * Revenue minus budget. Negative means the title lost money.
 */
export function getNetProfit(revenue: number, budget: number): number {
  const net_profit = revenue - budget
  return net_profit;
}

/**
 * Net profit as a percentage of revenue.
 */
export function getNetMargin(net_profit: number, revenue: number): number {
  const net_margin = (net_profit / revenue) * 100
  return net_margin 
}
