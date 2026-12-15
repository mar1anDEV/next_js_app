/**
 * Keeps only the items that have `belongs_to_collection`.
 * Note: only full details responses have that field; list/search summaries never do.
 */
export function Check_belonging(results: any[]){
  const checking = results?.filter((item:any) => item && item.belongs_to_collection)
  
  return checking
}