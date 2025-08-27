import { useSelector,useDispatch } from "react-redux";
import "./App.css";
import {login, logout} from './features/authReducer'
import {toggleTheme} from './features/themeReducer'


function App() {
  
  const theme = useSelector((state)=> state.theme.mode);  
  const auth = useSelector((state)=> state.auth);
  const dispatch = useDispatch();
  console.log("Current theme:", theme);

   return (
    <div
      className={`h-screen flex flex-col items-center justify-center transition-colors duration-500 ${
        theme === 'light' ? 'bg-white text-black' : 'bg-gray-900 text-white'
      }`}
    >
      <h1 className="text-3xl font-bold mb-6">Theme + Auth Mock</h1>

      {/* Theme Toggle */}
      <button
        onClick={() => dispatch(toggleTheme()) }
        className="px-4 py-2 mb-4 rounded-lg shadow bg-blue-500 text-white"
      >
        Toggle Theme ({theme})
      </button>

      {/* Auth Mock */}
        {auth.isLoggedIn ? (
      <div className="flex flex-col items-center">
        <p className="mb-2">Welcome, {auth.user?.name} 🎉</p>
        <button
          onClick={() => dispatch(logout())}
          className="px-4 py-2 rounded-lg shadow bg-red-500 text-white"
        >
          Logout
        </button>
      </div>
      ) : (
      <button
        onClick={() => {
            console.log(login({ name: "Parth" }));  // should print {type: ".../login", payload: {...}}
            dispatch(login({ name: "Parth" }));
          }}
        className="px-4 py-2 rounded-lg shadow bg-green-500 text-white"
      >
        Login
      </button>
)}

    </div>
  );
}

export default App;