import { Navigate } from "react-router-dom";

function UserRoute({ children }) {

   const token = sessionStorage.getItem("token");

   const role = sessionStorage.getItem("role");

   if(!token){

      return <Navigate to="/" />;

   }

   if(role !== "User"){

      return <Navigate to="/admin" />;

   }

   return children;
}

export default UserRoute;