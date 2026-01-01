import Image from 'next/image'
import React from 'react'

const Logo = () => {
  return (
    <div>
        <div className=''>
            <Image src="/images/llogo.png" alt="Logo" width={200} height={200} />
        </div>
    </div>
  )
}

export default Logo