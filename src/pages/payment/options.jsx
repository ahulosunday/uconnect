import React, { useState } from 'react';

import Select from 'react-select';
import { colourOptions } from '../data';



export default  () => {
     const [selectedOption, setSelectedOption] = useState(null);

 const load = async e =>{
	
	await app.get(`/patient/get/${selectedOption}/1/hmo`)
    .then(res =>{
   const obj = res.data.map((result, index)=>{
			return Object.assign({
				value: result.id,
				label: result.hospital_id +' ' + result.complete_name,
				
			})
		});
		
		setData(obj)
	
    })

    .catch(err=>{
 //showToastMessage('Error occured while loading patients' + err, 'error')
    })
	
}
load();
   const options = [
     { value: "0", label: "ok" },
     { value: "1", label: "Ahulo" },
     { value: "2", label: "sunday" },
     { value: "3", label: "Ibu" },
     { value: "4", label: "Odeh" },
     { value: "5", label: "5" },
     { value: "6", label: "6" },
     { value: "7", label: "7" },
     { value: "8", label: "8" },
     { value: "9", label: "9" },
     { value: "10", label: "10" },
     { value: "11", label: "11" },
     { value: "12", label: "12" }
   ];
   const handleTypeSelect = (e) => {
     setSelectedOption(e.value);
    console.log(e.value)
 
   };
  return (
    <>
      <Select
        options={options}
        onChange={handleTypeSelect}
        value={options.find(function (option) {
          return option.value === selectedOption;
        })}
      
        
      />
      <div
        style={{
          color: 'hsl(0, 0%, 40%)',
          display: 'inline-block',
          fontSize: 12,
          fontStyle: 'italic',
          marginTop: '1em',
        }}
      >
           </div>
    </>
  );
};

