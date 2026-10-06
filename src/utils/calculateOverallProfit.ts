import { formatFinancialValue } from "./formatFinancialValue"

export function calculateProfit(revenue:number){
    
    
    
    const set_dict = {
        "net_profit" : formatFinancialValue(revenue)-(100 * 2.5),
        "net_margin": 10 / 100,
        "status" : "negative"
    }
    console.log(set_dict.net_margin)
}

