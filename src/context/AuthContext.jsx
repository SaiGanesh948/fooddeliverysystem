import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('biteswift_current_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [usersList, setUsersList] = useState(() => {
    const savedUsers = localStorage.getItem('biteswift_users');
    // Pre-populate with some default credentials for testing
    if (!savedUsers) {
      const defaultUsers = [
        {
          name: 'Jane Customer',
          email: 'customer@biteswift.com',
          password: 'password123',
          role: 'customer'
        },
        {
          name: 'Chef Restaurant',
          email: 'restaurant@biteswift.com',
          password: 'password123',
          role: 'restaurant'
        }
      ];
      localStorage.setItem('biteswift_users', JSON.stringify(defaultUsers));
      return defaultUsers;
    }
    return JSON.parse(savedUsers);
  });

  // Keep localStorage in sync with user state
  useEffect(() => {
    if (user) {
      localStorage.setItem('biteswift_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('biteswift_current_user');
    }
  }, [user]);

  // Keep localStorage in sync with users list
  useEffect(() => {
    localStorage.setItem('biteswift_users', JSON.stringify(usersList));
  }, [usersList]);

  // Register a new user
  const register = (name, email, password, role) => {
    return new Promise((resolve, reject) => {
      // Simulate network latency
      setTimeout(() => {
        const emailExists = usersList.some(u => u.email.toLowerCase() === email.toLowerCase());
        if (emailExists) {
          reject(new Error('An account with this email already exists.'));
          return;
        }

        const newUser = { name, email: email.toLowerCase(), password, role };
        setUsersList(prev => [...prev, newUser]);
        resolve({ success: true });
      }, 800);
    });
  };

  // Login user
  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const foundUser = usersList.find(
          u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (!foundUser) {
          reject(new Error('Invalid email or password.'));
          return;
        }

        const sessionUser = {
          name: foundUser.name,
          email: foundUser.email,
          role: foundUser.role
        };

        setUser(sessionUser);
        resolve(sessionUser);
      }, 800);
    });
  };

  // Logout user
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, usersList }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
