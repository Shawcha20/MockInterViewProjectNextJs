import React, { ReactNode } from 'react'
import SignInPage from './sign-in/page'
export default function Authlayout({children}:{children:ReactNode}) {
  return (
   <div className='auth-layout'>{children}</div>
  )
}
