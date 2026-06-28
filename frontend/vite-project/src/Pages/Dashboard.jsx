import { useEffect, useState } from "react";
import API from "../Service/api";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const email = localStorage.getItem("email");

    API.get(`/auth/profile?email=${email}`)
      .then((res) => setUser(res.data.user))
      .catch((err) => console.log(err));
  }, []);

  if (!user) return <h1>Loading...</h1>;

  return (
    <div>
      <h1>Welcome {user.name}</h1>
      <p>{user.email}</p>
      <p>{user.isVerified ? "Verified" : "Not Verified"}</p>
    </div>
  );
}

export default Dashboard;