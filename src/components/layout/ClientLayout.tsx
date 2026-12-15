
'use client'


import { useState } from 'react'
import Providers from '@/providers/Providers'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NotFound from '@/app/not-found'

/**
 * App shell on the client: React Query providers, navbar, page content and footer.
 * Shows `NotFound` instead if the API is marked unhealthy (no code sets that flag yet).
 */
export default function ClientLayout({ children }: { children: React.ReactNode }) {
  
  const [isAPIHealthyBool,setAPIHealthBool] = useState(true)

  return (

      isAPIHealthyBool ?(<main id="main_app" className="min-h-screen relative">
        <Providers>
          <div className='flex flex-col min-h-screen'>
            <Navbar/>
            <div className='flex-1'>{children}</div>
            <Footer/>
          </div>
        </Providers>
      </main>):(<NotFound typeError='api-failure' errCode='404' describeFailure='Failure'/>)

  )
}
