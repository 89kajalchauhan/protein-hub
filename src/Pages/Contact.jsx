import React from 'react'

const Contact = () => {
  return (
    <div>
        <h1>Contact us </h1>
        <form>
            <input placeholder='Name'/>
             <input placeholder='Email'/>
             <textarea placeholder='Massage'></textarea>
             <button>Send Massage</button>
        </form>
    </div>
  )
}

export default Contact