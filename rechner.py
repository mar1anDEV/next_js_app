budget = 50.0
box_office = 226.3
studio_share = box_office * 0.5
marketing = 40.0
total_costs = budget + marketing
clean_profit = studio_share - total_costs
profit_percentage_of_budget = (clean_profit / budget) * 100
profit_percentage_of_total = (clean_profit / total_costs) * 100
margin = (clean_profit / studio_share) * 100

print(f"Clean Profit: {clean_profit}")
print(f"Percentage of Budget: {profit_percentage_of_budget}%")
print(f"Percentage of Total Costs: {profit_percentage_of_total}%")
print(f"Profit Margin: {margin}%")
