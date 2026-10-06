export function formatFinancialValue(value: number): number {
  const converted_value = value / 1000000 ;
  return converted_value
}

// export function getNetProfit(revenue: number, budget: number): number {
//   const cleanRevenue = formatFinancialValue(revenue);
//   const cleanBudget = formatFinancialValue(budget);
  
//   const net_profit = cleanRevenue - (cleanBudget * 2.5);
//   return net_profit;
// }

// export function getNetMargin(net_profit: number, budget: number): number {
//   const cleanBudget = formatFinancialValue(budget);
//   const cleanNetProfit = formatFinancialValue(net_profit)
//   if (cleanBudget === 0) return 0; 

//   const net_margin = (cleanNetProfit / cleanBudget) * 100;
//   console.log(formatFinancialValue(net_profit))
//   return net_margin;
// }

