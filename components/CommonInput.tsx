// "use client"

import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { FieldError } from 'react-hook-form';

interface CommonInputType{
    label:string;
    variant:"outlined" | "filled" | "standard"
    validations?:any
    error?:FieldError ;
    helperText?:string
}

const CommonInput = ({label,variant ,validations,error,helperText}:CommonInputType) => {
  return (
    <>
     <Box
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }} 
    >
      <TextField id="outlined-basic" label={label} variant={variant} {...validations} error={error} helperText={helperText} />
    </Box>
    </>
  )
}

export default CommonInput

