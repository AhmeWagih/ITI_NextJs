import { getSession, signIn } from "next-auth/react";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

const UsersComponent = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsloading] = useState(true);
  const router = useRouter()
  async function securePage() {
    const session = await getSession();
    if (!session) {
        router.replace("/")
    //   signIn();
      setIsloading(true);
    } else {
      setIsloading(false);
    }
  }

  async function getUsers() {
    const res = await fetch("https://dummyjson.com/users");
    const data = await res.json();
    console.log(data);
    setUsers(data.users);
    setIsloading(false);
  }
  useEffect(() => {
    securePage();
    if (isLoading) {
      getUsers();
    }
  }, []);

  if (isLoading) return <h1>Loading...</h1>;
  return (
    <div>
      <h1>Users</h1>
      {users.map((u) => {
        return <h1 key={u.id}>{u.firstName}</h1>;
      })}
    </div>
  );
};

export default UsersComponent;
