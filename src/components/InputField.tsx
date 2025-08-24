import React, { useState } from "react";

interface InputFieldProps {
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  clearable?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  loading,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
}) => {
  const [value, setValue] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const sizeClasses = {
    sm: "py-1 px-2 text-sm",
    md: "py-2 px-3 text-base",
    lg: "py-3 px-4 text-lg",
  };

  const variantClasses = {
    filled: "bg-gray-200 dark:bg-gray-700 border border-gray-200 dark:border-gray-600",
    outlined: "border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800",
    ghost: "bg-transparent border border-transparent",
  };

  return (
    <div className="flex flex-col w-full mb-4">
      {label && <label className="mb-1 text-gray-800 dark:text-gray-200 font-medium">{label}</label>}

      <div className="relative flex items-center">
        <input
          type={type === "password" && showPassword ? "text" : type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={`${sizeClasses[size]} ${variantClasses[variant]} rounded w-full text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all ${
            invalid ? "border-red-500 dark:border-red-400" : ""
          }`}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 text-gray-600 dark:text-gray-300 hover:scale-110 transition"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}

        {clearable && value && (
          <button
            type="button"
            onClick={() => setValue("")}
            className="absolute right-8 text-gray-600 dark:text-gray-300 hover:scale-110 transition"
          >
            ✖
          </button>
        )}

        {loading && <div className="absolute right-2 animate-spin">⏳</div>}
      </div>

      {helperText && !invalid && <span className="text-xs text-gray-500 dark:text-gray-400">{helperText}</span>}
      {invalid && errorMessage && <span className="text-xs text-red-500 dark:text-red-400">{errorMessage}</span>}
    </div>
    
  );
  
};
