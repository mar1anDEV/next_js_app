export function formatFinancialValue(value:number): any {
    const converted_value = Math.floor(value / 1000000);
    if(value > 1000000)
    return converted_value
    else
    return 0
  }