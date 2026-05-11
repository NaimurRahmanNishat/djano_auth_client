import { useSelector, useDispatch } from "react-redux";
import { logoutAction, selectCurrentUser, selectIsAuthenticated } from "../../redux/features/auth/authSlice";
import { useLogoutMutation } from "../../redux/features/auth/authApi";
import { Link, useNavigate } from "react-router";
const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const [logout] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logout({}).unwrap();
      dispatch(logoutAction());  
      navigate('/');
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 px-5 py-3 border-b">
        <h1 className="text-2xl font-bold">National Academic Records</h1>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {user?.image ? (
                  <img 
                    src={user.image} 
                    alt="profile" 
                    className="w-8 h-8 rounded-full object-cover border"
                  />
                ) : (
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    👤
                  </div>
                )}
                <span className="font-medium text-sm">{user?.username}</span>
              </div>
              
              <button 
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-1.5 px-4 rounded text-sm transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-1.5 px-4 rounded text-sm transition">
                  Login
                </button>
              </Link>
              <Link to="/register">
                <button className="border border-blue-500 text-blue-500 hover:bg-blue-50 font-bold py-1.5 px-4 rounded text-sm transition">
                  Register
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="p-5">
        <h2 className="text-xl">Welcome to the Dashboard</h2>
      </div>
    </div>
  );
};

export default Home;
