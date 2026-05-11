// src/App.tsx
import { Outlet } from "react-router";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useGetProfileQuery } from "./redux/features/auth/authApi"; 
import { setCredentials } from "./redux/features/auth/authSlice";

const App = () => {
  const dispatch = useDispatch();
  const { data: userData, isLoading, isSuccess } = useGetProfileQuery(undefined);

  useEffect(() => {
    if (isSuccess && userData) {
      dispatch(setCredentials({ user: userData }));
    }
  }, [userData, isSuccess, dispatch]);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
        <span className="ml-3 font-medium">Loading session...</span>
      </div>
    );
  }

  return (
    <div>
      <Outlet />
    </div>
  );
};

export default App;