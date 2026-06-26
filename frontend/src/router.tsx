import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginView from "./views/LoginView";
import RegisterView from "./views/RegisterView";
import AuthLayout from "./layouts/AuthLayout";
import LinkTreeView from "./views/LinkTreeView";
import ProfileView from "./views/admin/ProfileView";
import AppLayout from "./layouts/AppLayout";

// defines routes to determine which component is rendered depending on the current clien-side URL
export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/" element={<AuthLayout />}>
          <Route path="login" element={<LoginView />}></Route>
          <Route path="register" element={<RegisterView />}></Route>
        </Route>

        <Route path="/admin" element={<AppLayout />}>
          <Route index={true} element={<LinkTreeView />}></Route>
          <Route path="profile" element={<ProfileView />}></Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
