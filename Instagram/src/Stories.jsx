import React, { useEffect } from 'react'
import { useState } from 'react'

function Stories() {


const [Stories, setStories] = useState([])

useEffect(() => {
    fetch('http://localhost:3000/stories')
        .then((data) => data.json())
        .then((data) => setStories(data))
        .catch((err) => console.log(err));
}, [])

  return (
    <div className='story d-flex'>
      {Stories.length > 0 ? (
        Stories.map((story) => (
          <div key={story.id} className='mx-1'>
            <div className='gradient-border'>
              <img src={story.userProfilePic} alt="story" className='story-dp rounded-circle d-flex'/>
            </div>
           
            <p className='text-truncate' style={{maxWidth: "50px"}}>{story.username}</p>
          </div>
      ))):(
        <p>Loading Stories...</p>
      )}
    </div>
  )
}

export default Stories