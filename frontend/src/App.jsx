
import { useState } from "react";
function App(){
  const [name, setName]= useState("");
  const [email,setEmail]= useState("");
  const [course,setCourse]= useState("Python");
  const handleSubmit = async(e)=>{
  e.preventDefault();
  const studentData ={
    name,
    email,
    course
  };
  try{
    const response = await fetch(
      "http://localhost:5000/add-student",
      {
        method:"POST",
        headers:{
          "Content-Type": "application/json"
        },
        body:JSON.stringify(studentData)
      }
    );
    const result = await response.json();
    if (response.ok){
      alert(result.message);
      setName("");
      setEmail("");
      setCourse("Python");
    }else{
      alert(result.message);
    }
  }catch (error){
    console.log(error);
    alert("Something went wrong!");
  }
  } ;
  return(
    <div style={{
      width:"350px",
      margin:"80px auto",
      padding:"25px",
      border:"1px solid gray",
      borderRadius:"10px"
    }}>
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <label>Student Name</label>
        <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e)=> setName(e.target.value)}
        required
        style={{ width:"100%",padding:"10px",marginBottom:"15px"}}
        />
        <label>Email</label>
        <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        required
        style={{width:"100%",padding:"10px",marginBottom:"15px"}}
        />
        <label>Course</label>
        <select
        value={course}
        onChange={(e)=>setCourse(e.target.value)}
        style={{width:"100px",padding:"10px",marginBottom:"20px"}}
        >
          <option value="Python">Python</option>
          <option value="MERM Stack"></option>
          <option value="Java">Java</option>
          <option value="Web Designing">Web Designing</option>
        </select>
        <button
        type="submit"
        style={{
          width:"100%",
          padding:"10px",
          background:"blue",
          color:"white",
          border:"none",
          cursor:"pinter"
        }}
        >
          Register Student
        </button>
      </form>
    </div>
  );
}
export default App;