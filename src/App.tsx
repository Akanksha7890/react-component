import React from "react";
import { ThemeToggle } from "./components/ThemeToggle";
import { InputField } from "./components/InputField";
import { DataTable } from "./components/DataTable";

const App: React.FC = () => {
  const tableData = [
    { id: 1, name: "Akanksha", age: 22 },
    { id: 2, name: "Rahul", age: 25 },
    { id: 3, name: "Sneha", age: 21 },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-6 space-y-6">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <div className="max-w-md mx-auto space-y-4">
        <InputField label="Username" placeholder="Enter username" helperText="This is helper text" size="md" variant="outlined"/>
        <InputField label="Password" placeholder="Enter password" type="password" clearable helperText="Show/Hide password" size="md" variant="outlined"/>
        <InputField label="Email" placeholder="Enter email" invalid errorMessage="Invalid email" size="md" variant="outlined"/>
      </div>

      <div className="max-w-3xl mx-auto">
        <DataTable data={tableData} />
      </div>
    </div>
  );
};

export default App;
