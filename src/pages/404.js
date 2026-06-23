import { useRouter } from "next/router";
import React from "react";

const Error = () => {
  const router = useRouter();
  return (
    <div>
      <h1 className="alert alert-danger">404 page</h1>
      <button
        type=""
        className="btn btn-dark"
        onClick={() => router.replace("/")}
      >
        Back to Home
      </button>
    </div>
  );
};

export default Error;
Error.getLayout = function (page) {
  return <>{page}</>;
};
