import React,{ usestate} from 'react';
function SimpleForm(){
	const[formData,setFormData]=useState({name:",email:"});
	const[submitted,setsubmitted]=useState(false);
	const handleSubmit=(e)=>{
		e.preventDeafult();
		setSubmitted(true);
	};
	const handleChange=(e)=>{
		setFormData({...formData,[e.target.name]:e.target.value});
	};
	if(submitted){
		return(
		<div style={{padding:'20px',textAlign:'center'}}>
		<h2>Thank you for submitting!</h2>
		<p> We received your details.</p>
		<buttton
		onClick={()=>setSubmitted(false)}
		style={{padding:'8px16px',marginTop:'10px'}}
		>
		Submit Again
		</button>
		</div>
		);
	}
	return(
	<form onSubmit={handleSubmit}style={{padding:'20px'}}>
	<input
	 type="text"
	 name="name"
	 value={formData.name}
	 onChange={handleChange}
	 placeholder="Your Name"
	 required
	 style={{display:'block',margin:'10px0',padding:'8px',width:'100%'}}
	 />
	 <input>
	 type="email"
	 name="email"
	 value={formData.email}
	 onChange={handleChange}
	 placeholder="Your Email"
	 required
	 style={{display:'block',margin:'10px0',padding:'8px',width:'100%'}}
	 />
	 <button type="submit" style={{padding:'8px16px',marginTop:'10px}}>
	 Submit
	 </button>
	</form>
	 );
}

export default SimpleForm;