import React from 'react'
import Button from '@mui/material/Button';

interface CommonButtonType{
    variant : "text" | "contained" | "outlined"
    type: "button" | "submit"
}

const CommonButton = ({variant , type ="button"}:CommonButtonType) => {
  return (
    <div>
      <Button variant={variant} type={type}>Text</Button>
    </div>
  )
}

export default CommonButton