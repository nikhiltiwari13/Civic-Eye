import { createContext, useEffect, useState } from 'react';

export const StoreContext = createContext(null); //It is a container to hold global data

//This component will wrap the app and provide global data to all components
const StoreContextProvider = ({ children }) => {
  const url = 'http://localhost:5000';
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const isTokenExpired = (token) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  };

  useEffect(() => {
    //This is for , when I referesh page so I am not getting logged out
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    // ✅ Token exists?
    if (storedToken) {
      // ✅ Check expiration
      if (isTokenExpired(storedToken)) {
        // expired → nuke
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
      } else {
        // valid → set
        setToken(storedToken);
        setUser(storedUser ? JSON.parse(storedUser) : null);
      }
    }
    setLoadingAuth(false);
  }, []);
  const contextValue = {
    //here we define all global data and functions to be shared
    url,
    token,
    setToken,
    user,
    setUser,
    loadingAuth,
  };

  return (
    //It says that I’m providing (sharing) the data stored in contextValue to all components inside me
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
