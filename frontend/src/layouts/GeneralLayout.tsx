import { Outlet } from "react-router-dom";
import AuthProvider from "../auth/AuthProvider";

/**
 * This is the application main layout
 * It fetches the user so child layouts and components can access this optional information using the useAuth cusotm hook
 * @returns 
 */
export default function GeneralLayout(){

 return (
   <AuthProvider>
      <Outlet />
   </AuthProvider>
 );

}