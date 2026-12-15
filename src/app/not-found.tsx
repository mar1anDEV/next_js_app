import Link from "next/link"

/**
 * Shown for unknown routes, and by `ClientLayout` when the API is marked unhealthy.
 * Currently an empty frame; the props are not rendered yet.
 */
export default function NotFound({typeError,errCode,describeFailure}:{typeError:string,errCode:string,describeFailure:string}) {
  return (
    <div className="error_component h-screen relative bg-black/60">
        <div className="bg-white/10 absolute inset-0 flex justify-center items-center">
            <div className="p-6 w-[300px] h-[300px] relative">
              <div className="absolute inset-0">
                  
              </div>
            </div>
        </div>
    </div>
  )
}