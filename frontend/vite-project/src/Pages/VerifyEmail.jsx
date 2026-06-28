import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../Service/api";

function VerifyEmail() {

  const { token } = useParams();

  const navigate = useNavigate();

  const [message, setMessage] = useState("Verifying your email...");

  useEffect(() => {

    verify();

  }, []);

  const verify = async () => {

    try {

      const res = await API.get(`/auth/verify/${token}`);

      setMessage(res.data.message);

      setTimeout(() => {

        navigate("/dashboard");

      }, 2000);

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
          "Verification Failed"
      );

    }

  };

  return (
    <div className="min-h-screen flex justify-center items-center">

      <div className="bg-white p-10 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center">

          {message}

        </h1>

      </div>

    </div>
  );
}

export default VerifyEmail;