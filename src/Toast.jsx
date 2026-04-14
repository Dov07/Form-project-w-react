import React from 'react'
import Check from './assets/images/icon-success-check.svg'
import './toast.css'
const Toast = () => {
  return (



    <div className="success-popup">
      <div className="success-header">
        <img src={Check} alt="success" />
        <span>Message Sent!</span>
      </div>
      <p>Thanks for completing the form. We'll be in touch soon!</p>
    </div>
  )
}

export default Toast