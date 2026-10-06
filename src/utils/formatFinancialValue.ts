export function formatFinancialValue(value:number): number {
    const converted_value = Math.floor(value / 1000000);
    if(value > 1000000)
    return converted_value
      else
    return 0
  }
export function getNetProfit(revenue:number) : number {
    const net_profit = formatFinancialValue(revenue) - (100 * 2.5)
    return net_profit
}

export function getNetMargin(net_profit:number,budget:number) : any{
  const net_margin = (getNetProfit(net_profit) / formatFinancialValue(budget)) * 100
  return net_margin
}