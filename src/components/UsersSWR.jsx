import React from "react";
import useSWR from "swr";

async function getUsers() {
  const res = await fetch("http://localhost:3000/api/users");
  const data = await res.json();
  return data;
}
const UsersSWR = () => {
    const {data,error} = useSWR("users",getUsers)
    if(error) return "Error"
    if(!data) return "Loading"
  return (
    <div>
      <h1>UsersSWR</h1>
      {
        data.map((d)=>{
            return <h1 key={d.id}>{d.firstName}</h1>
        })
      }
    </div>
  );
};

export default UsersSWR;
