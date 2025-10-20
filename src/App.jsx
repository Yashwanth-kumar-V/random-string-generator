import React, { useState, useCallback, useEffect, useRef } from 'react';

// The main App component for the random string generator
function App() {
  // State variables using the useState hook
  const [length, setLength] = useState(8); // For string length, default 8
  const [numberAllowed, setNumberAllowed] = useState(false); // To include numbers
  const [charAllowed, setCharAllowed] = useState(false); // To include special characters
  const [password, setPassword] = useState(""); // To store the generated password

  // useRef hook to get a reference to the password input element for copying
  const passwordRef = useRef(null);

  // useCallback memoizes the password generation function so it's not recreated on every render
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()-_=+[]{}~`";

    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  // useCallback to memoize the copy function
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  // useEffect hook to re-run the password generator whenever its dependencies change
  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  // JSX for rendering the component's UI
  return (
    // Full-screen container to set the background color for the entire page
    <div className="min-h-screen w-full bg-slate-900 flex justify-center items-center py-8 px-4">
      {/* Main card with the new color palette */}
      <div className="w-full max-w-lg mx-auto shadow-lg rounded-xl px-6 py-8 text-teal-400 bg-gray-800">
        <h1 className='text-white text-center text-2xl mb-6 font-semibold'>Random String Generator</h1>
        
        {/* Password display and copy button with updated styles */}
        <div className="flex shadow rounded-lg overflow-hidden mb-6">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-2 px-4 text-lg bg-gray-900 text-white"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className='outline-none bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 text-lg shrink-0 transition-colors duration-300'
          >
            Copy
          </button>
        </div>

        {/* Controls with updated label colors for better contrast */}
        <div className='flex flex-col sm:flex-row text-sm gap-y-4 sm:gap-x-4'>
          <div className='flex items-center gap-x-2 flex-grow'>
            <input
              type="range"
              min={6}
              max={50}
              value={length}
              className='cursor-pointer w-full'
              onChange={(e) => { setLength(e.target.value) }}
            />
            <label className="whitespace-nowrap font-medium text-lg text-white">Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-2">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              className="w-5 h-5"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput" className="font-medium text-lg text-white">Numbers</label>
          </div>
          <div className="flex items-center gap-x-2">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              className="w-5 h-5"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="characterInput" className="font-medium text-lg text-white">Symbols</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

