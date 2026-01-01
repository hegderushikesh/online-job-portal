import dayjs from 'dayjs'
import React from 'react'

export default function JobCard(props) {
  const data1=dayjs(Date.now());
  const diffindays=data1.diff(dayjs(props.postedOn),'day'); 
  return (
    <div className='mx-40 mb-4'>
      <div className='flex justify-between items-center px-6 py-4 bg-zinc-200 rounded-md border border-black shadow-lg hover:border-blue-500 hover:translate-y-1 hover:scale-100'>
        <div className='flex flex-col items-start gap-2'>
          <h1 className='font-semibold text-lg'>{props.title}-{props.company}</h1>
          <p>{props.type} &#x2022; {props.experience} &#x2022; {props.location}</p>
          <div className='flex items-center gap-2'>
            {props.skills.map((skill, index) => (
              <p key={index} className='text-gray-500 py-1 rounded-md border border-black'>{skill}</p>
            ))}
          </div>
        </div>
        <div className='flex items-center gap-4'>
        <p className='text-gray-500'>Posted {diffindays} days ago</p>
        <a href={props.job_link} target="_blank" rel="noopener noreferrer">
        <button className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600'>Apply Now</button>
        </a>
        </div>
      </div>
    </div>
  )
}
