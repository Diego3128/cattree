import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginView from "./views/LoginView";
import RegisterView from "./views/RegisterView";
import AuthLayout from "./layouts/AuthLayout";
import LinkTreeView from "./views/LinkTreeView";
import ProfileView from "./views/admin/ProfileView";
import AppLayout from "./layouts/AppLayout";
import HandleView from "./views/HandleView";
import NotFoundPage from "./views/NotFoundPage";
import HomeView from "./views/HomeView";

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
        {/* TODO: Create a new layout that works for both: authenticated & not-authenticated users. So we can provide a user object to the child components */}
        <Route path="/:handle" element={<AuthLayout />}>
          <Route index={true} element={<HandleView />}></Route>
        </Route>

        <Route path="/not-found" element={<AuthLayout />}>
          <Route index={true} element={<NotFoundPage />}></Route>
        </Route>

        {/* TODO: Create a new layout that works for both: authenticated & not-authenticated users. So we can provide a user object to the child components */}
        <Route path="/" element={<HomeView />}></Route>
      </Routes>
    </BrowserRouter>
  );
}
