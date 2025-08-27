"use client";

import { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface StatusSelectProps {
  label?: string;
  register: UseFormRegisterReturn;
  error?: FieldError;
}

export const StatusSelect = ({ label = "Status", register, error }: StatusSelectProps) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
      <select
        {...register}
        className={`w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
          error ? "border-red-400" : ""
        }`}
      >
        <option value="true">Ativo</option>
        <option value="false">Inativo</option>
      </select>
      {error && <p className="text-red-400 text-sm mt-1">{error.message}</p>}
    </div>
  );
};
