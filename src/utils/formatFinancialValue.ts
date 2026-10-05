export function formatFinancialValue(value:number): any {
    const converted_value = Math.floor(value / 1000000);
    if(value > 1000000)
    return converted_value
    else
    return 0
  }


  {
  "movie_finance_formulas": [
    {
      "formula_name": "Quick Break-Even Check (The 2.5x Rule)",
      "equation": "Break_Even_Revenue = Production_Budget * 2.5",
      "description": "The fastest industry benchmark used by analysts to estimate a film's survival threshold. It instantly factors in standard global marketing expenses and the average 50% box office split taken by theater chains.",
      "banking_context": "Used for initial screening and quick risk filtering before deeper underwriting begins."
    },
    {
      "formula_name": "Net Theatrical Profit / Loss (Explicit Cash Flow)",
      "equation": "Net_Theatrical_Profit = (Global_Box_Office_Revenue * 0.50) - (Production_Budget + Marketing_Costs)",
      "description": "Calculates the actual net dollar amount returned to the studio from its theatrical run. It isolates theater revenue splits (~50%) and subtracts total upfront operational expenditures (production + P&A global advertising).",
      "banking_context": "The primary formula for calculating core theatrical asset performance. A negative result indicates a theatrical deficit that requires downstream recovery."
    },
    {
      "formula_name": "Net Profit Margin Percentage",
      "equation": "Net_Margin_Percentage = (Net_Theatrical_Profit / Production_Budget) * 100",
      "description": "Measures the capital efficiency and return on investment (ROI) relative to the initial principal capital deployed (the production budget). Displays the exact magnitude of the gain or loss as a percentage.",
      "banking_context": "Matches standard corporate banking metrics. A negative percentage (e.g., -20%) explicitly indicates the proportion of the original loan or investment principal lost during the initial theatrical window."
    }
  ]
}