import React from 'react'
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify'

const notify = {
    success: (message) => {
        toast.success(message)
    },
    error: (message) => {
        toast.error(message)
    },
    info: (message) => {
        toast.info(message)
    }
}

const CustomNotification = () => {
  return <ToastContainer position="top-right" autoClose={3000} />;
}

export {notify, CustomNotification}