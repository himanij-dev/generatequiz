import React from 'react'
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

const CommoncheckBox = () => {
  return (
     <FormGroup>
      <FormControlLabel  control={<Checkbox />} label="Required" />
    </FormGroup>
  )
}

export default CommoncheckBox