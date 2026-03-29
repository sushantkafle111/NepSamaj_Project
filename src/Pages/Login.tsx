import React, { useState } from 'react';

// Type definitions
type FormType = 'login' | 'signup';

interface LoginData {
  username: string;
  password: string;
}

interface SignupData {
  username: string;
  email: string;
  password: string;
  confirm_password: string;
}

interface LoginFormProps {
  loginData: LoginData;
  onLoginChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

interface SignupFormProps {
  signupData: SignupData;
  onSignupChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

interface LeftPanelProps {
  activeForm: FormType;
  onSignupClick: () => void;
  onLoginClick: () => void;
}

// Left Panel Component
const LeftPanel: React.FC<LeftPanelProps> = ({ activeForm, onSignupClick, onLoginClick }) => {
  const gradientClass = activeForm === 'signup' 
    ? 'bg-gradient-to-b from-green-500 to-green-700' 
    : 'bg-gradient-to-b from-blue-600 to-blue-800';

  return (
    <div className={`col-span-1 text-white text-center p-12 flex flex-col justify-center items-center transition-all duration-500 ${gradientClass}`}>
      
      {activeForm === 'login' ? (
  <>
    <h2 className="text-2xl mb-[20px] font-semibold mt-4">Don't have account ?</h2>
    <button 
      onClick={onSignupClick}
      className="border-none mb-[80px] text-base py-3 px-8 rounded-md bg-white w-[180px] mx-auto text-black font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-md"
    >
      Sign up
    </button>
  </>
) : (
  <>
    <h2 className="text-2xl mb-[20px] font-semibold mt-4">Already have an account ?</h2>
    <button 
      onClick={onLoginClick}
      className="border-none mb-[80px] text-base py-3 px-8 rounded-md bg-white w-[180px] mx-auto text-black font-medium hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-md"
    >
      Login
    </button>
  </>
)}
    </div>
  );
};

// Login Form Component
const LoginForm: React.FC<LoginFormProps> = ({ loginData, onLoginChange, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} className="text-center">
      <h1 className="text-black text-3xl font-bold p-5">Login Form</h1>
      
      <div className="flex flex-col items-center space-y-5">
        <input 
          type="text" 
          name="username"
          placeholder="Username" 
          value={loginData.username}
          onChange={onLoginChange}
          className="w-[280px] px-4 py-3 text-sm border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
          required
        />
        <input 
          type="password" 
          name="password"
          placeholder="Password" 
          value={loginData.password}
          onChange={onLoginChange}
          className="w-[280px] px-4 py-3 text-sm border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
          required
        />
        <button 
          type="submit" 
          className="w-[280px] py-3 text-base text-white bg-blue-600 rounded-lg border-none hover:bg-blue-700 hover:scale-105 transition-all duration-300 font-medium shadow-md"
        >
          Login
        </button>
      </div>
    </form>
  );
};

// Signup Form Component
const SignupForm: React.FC<SignupFormProps> = ({ signupData, onSignupChange, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} className="text-center">
      <h1 className="text-black text-3xl font-bold p-5">Sign Up Form</h1>
      
      <div className="flex flex-col items-center space-y-4">
        <input 
          type="text" 
          name="username"
          placeholder="Username" 
          value={signupData.username}
          onChange={onSignupChange}
          className="w-[280px] px-4 py-3 text-sm border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
          required
        />
        <input 
          type="email" 
          name="email"
          placeholder="Email" 
          value={signupData.email}
          onChange={onSignupChange}
          className="w-[280px] px-4 py-3 text-sm border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
          required
        />
        <input 
          type="password" 
          name="password"
          placeholder="Password" 
          value={signupData.password}
          onChange={onSignupChange}
          className="w-[280px] px-4 py-3 text-sm border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
          required
        />
        <input 
          type="password" 
          name="confirm_password"
          placeholder="Confirm Password" 
          value={signupData.confirm_password}
          onChange={onSignupChange}
          className="w-[280px] px-4 py-3 text-sm border border-gray-300 rounded-lg outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
          required
        />
        <button 
          type="submit" 
          className="w-[280px] py-3 text-base text-white bg-green-500 rounded-lg border-none hover:bg-green-600 hover:scale-105 transition-all duration-300 font-medium shadow-md mt-2"
        >
          Sign Up
        </button>
      </div>
    </form>
  );
};

// Main Auth Container Component
const AuthContainer: React.FC = () => {
  const [activeForm, setActiveForm] = useState<FormType>('login');
  
  // Form states with types
  const [loginData, setLoginData] = useState<LoginData>({
    username: '',
    password: ''
  });

  const [signupData, setSignupData] = useState<SignupData>({
    username: '',
    email: '',
    password: '',
    confirm_password: ''
  });

  const handleSignup = (): void => {
    setActiveForm('signup');
  };

  const handleLogin = (): void => {
    setActiveForm('login');
  };

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSignupChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setSignupData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    console.log('Login Data:', loginData);
    alert('Login attempted with: ' + JSON.stringify(loginData));
  };

  const handleSignupSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    
    // Password confirmation validation
    if (signupData.password !== signupData.confirm_password) {
      alert('Password and Confirm Password do not match!');
      return;
    }
    
    console.log('Signup Data:', signupData);
    alert('Signup attempted with: ' + JSON.stringify(signupData));
  };

  return (
    <div className="container mx-auto w-[800px] h-[540px] rounded-lg shadow-xl overflow-hidden mr-[5px] ml-[5px]">
  <div className="grid grid-cols-1 md:grid-cols-3 h-full  mt-[80px] ">
    {/* Left Panel */}
    <LeftPanel 
      activeForm={activeForm}
      onSignupClick={handleSignup}
      onLoginClick={handleLogin}
    />

    {/* Right Panel - Forms */}
    <div className="col-span-2 bg-white m-2 rounded-lg p-6 relative overflow-y-auto content-center mb-[100px]">
      {/* Login Form */}
      <div 
        className={`transition-all duration-500 ${
          activeForm === 'login' ? 'block' : 'hidden'
        }`}
      >
        <LoginForm 
          loginData={loginData}
          onLoginChange={handleLoginChange}
          onSubmit={handleLoginSubmit}
        />
      </div>

      {/* Signup Form */}
      <div 
        className={`transition-all duration-500 ${
          activeForm === 'signup' ? 'block' : 'hidden'
        }`}
      >
        <SignupForm 
          signupData={signupData}
          onSignupChange={handleSignupChange}
          onSubmit={handleSignupSubmit}
        />
      </div>
    </div>
  </div>
</div>
  );
};

export default AuthContainer;