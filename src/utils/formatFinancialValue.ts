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



// export function getNetProfit(revenue: number, budget: number): number {
//   const net_profit = revenue - budget
//   return net_profit;
// }

// export function getNetMargin(net_profit: number, revenue: number): number {
//   const net_margin = (net_profit / revenue) * 100
//   return net_margin
// }
