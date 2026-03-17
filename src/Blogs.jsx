import React, { useState } from 'react'
import SingleBlog from './singleBlog'
import {useNavigate} from 'react-router-dom'
import './App.css'
const Blogs = () => {
    const navigate = useNavigate()
    const add = (id) => {
          const blog = blogs.find((b) => b.id === id)
          navigate("/singleblog", { state: { blog } })

        }

    
    const blogs=[
    {
      id: 1,
      title: 'First Blog Post',
      content: 'This is the content of the first blog post. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      id: 2,
      title: 'Second Blog Post',
      content: 'This is the content of the second blog post. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      id: 3,
      title: 'Third Blog Post',
      content: 'This is the content of the third blog post. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      id: 4,
      title: 'Fourth Blog Post',
      content: 'This is the content of the fourth blog post. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      id: 5,
      title: 'Fifth Blog Post',
      content: 'This is the content of the fifth blog post. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      id: 6,
      title: 'Sixth Blog Post',
      content: 'This is the content of the sixth blog post. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      id: 7,
      title: 'Seventh Blog Post',
      content: 'This is the content of the seventh blog post. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      id: 8,
      title: 'Eighth Blog Post',
      content: 'This is the content of the eighth blog post. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      id: 9,
      title: 'Ninth Blog Post',
      content: 'This is the content of the ninth blog post. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    {
      id: 10,
      title: 'Tenth Blog Post',
      content: 'This is the content of the tenth blog post. lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    }
  ]
   return (
    <div>
     <h1>Blogs Page</h1>
      <div className="blog-list">
        {blogs.map((blog) => (
          <div key={blog.id} className="blog-card">
            <h2>{blog.title}</h2>
            <p>{blog.content.substring(0, 30)}...</p>
            <button onClick={() => add(blog.id)}>
                Read More
            </button>
          </div>
        ))}
    </div>
    </div>





  )

}
export default Blogs