import React, { useState } from "react";

interface Data {
  id: number;
  name: string;
  age: number;
}

interface DataTableProps {
  data: Data[];
  loading?: boolean;
}

export const DataTable: React.FC<DataTableProps> = ({ data, loading }) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [sortAsc, setSortAsc] = useState(true);

  const toggleSelect = (id: number) => {
    setSelectedIds(selectedIds.includes(id) ? selectedIds.filter((i) => i !== id) : [...selectedIds, id]);
  };

  const sortedData = [...data].sort((a, b) =>
    sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );

  return (
    <div className="w-full overflow-x-auto border border-gray-300 dark:border-gray-600 rounded shadow-lg">
      {loading ? (
        <div className="p-4 text-center text-gray-700 dark:text-gray-200">Loading...</div>
      ) : data.length === 0 ? (
        <div className="p-4 text-center text-gray-700 dark:text-gray-200">No data available</div>
      ) : (
        <table className="min-w-full border-collapse animate-fadeIn">
          <thead className="bg-gradient-to-r from-blue-400 to-purple-500 text-white">
            <tr>
              <th className="p-2 border" />
              <th className="p-2 border cursor-pointer" onClick={() => setSortAsc(!sortAsc)}>
                Name {sortAsc ? "⬆️" : "⬇️"}
              </th>
              <th className="p-2 border">Age</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row) => (
              <tr
                key={row.id}
                className={`border-b hover:bg-blue-100 dark:hover:bg-blue-800 transition-all ${
                  selectedIds.includes(row.id) ? "bg-blue-200 dark:bg-blue-700" : "even:bg-gray-50 dark:even:bg-gray-800"
                }`}
              >
                <td className="p-2 border text-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(row.id)}
                    onChange={() => toggleSelect(row.id)}
                  />
                </td>
                <td className="p-2 border">{row.name}</td>
                <td className="p-2 border">{row.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
