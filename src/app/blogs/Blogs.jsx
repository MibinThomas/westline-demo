import AllBlogs from '@/src/components/blogs/AllBlogs'
import Banner from '@/src/components/blogs/Banner'
import Hero from '@/src/components/blogs/Hero'
import React from 'react'

function Blogs() {
  return (
    <div>
        <Hero/>
        <AllBlogs/>
        <Banner/>
    </div>
  )
}

export default Blogs