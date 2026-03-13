import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

const InputField = ({ data, setInput, setSearchParams }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const onSearchHandler = (e) => {
    e.preventDefault();

    if (data) {
      if (location.pathname === "/courses") {
        setSearchParams({ q: data });
      } else {
        navigate(`/courses?q=${data}`);
      }
    } else {
      if (location.pathname === "/courses") {
        setSearchParams({});
      }
    }
  };

  return (
    <form
      className="mt-8 flex w-full max-w-xl items-center gap-2"
      onSubmit={onSearchHandler}
    >
      {/* Input with icon inside */}
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Search Course..."
          value={data}
          onChange={(e) => setInput(e.target.value)}
          className="w-full border border-gray-500 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600 sm:hidden"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      {/* Text button → hidden on mobile */}
      <button
        type="submit"
        className="hidden sm:block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        Search
      </button>
    </form>
  );
};

export default InputField;
