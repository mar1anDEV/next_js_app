
/**
 * Full-screen "Something went wrong" message. (The `error` and `hasAPIFailure` props are not used yet.)
 */
export default function NotAvailable({error,hasAPIFailure}:{error:string,hasAPIFailure:boolean}) {
  return (
    <section className="h-screen bg-black/80 relative">
        <div className="absolute inset-0 bg-white/5 flex justify-center items-center">
            <div className="py-6">
              <h1 className="text-2xl text-white">Something went wrong</h1>
            </div>
        </div>
    </section>
  )
}