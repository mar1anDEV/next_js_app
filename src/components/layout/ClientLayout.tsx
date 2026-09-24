
'use client'


import { useState } from 'react'
import StyledComponentsRegistry from '@/lib/registry'
import Providers from '@/providers/Providers'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NotFound from '@/app/not-found'

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  
  const [isAPIHealthyBool,setAPIHealthBool] = useState(true)

  return (

      isAPIHealthyBool ?(<main id="main_app" className="min-h-screen relative">
        <StyledComponentsRegistry>
          <Providers>
            <div className='flex flex-col min-h-screen'>
              <Navbar/>
              <div className='flex-1'>{children}</div>
              <Footer/>
            </div>
          </Providers>
        </StyledComponentsRegistry>
      </main>):(<NotFound typeError='api-failure' errCode='404' describeFailure='Failure'/>)

  )
}
