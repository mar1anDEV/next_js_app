export function extractCollection(results:any[]){
    const belongs_to_collection = results?.map((item:any)=>
    item.id
  )
  console.log(belongs_to_collection)
  return belongs_to_collection
}