export function Check_belonging(results: any[]){
  const checking = results?.filter((item:any) => item && item.belongs_to_collection)
  
  return checking
}