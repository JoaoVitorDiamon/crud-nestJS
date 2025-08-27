"use client";

import { useState } from "react";
import { Farmers } from "@/type/FarmersType";
import { columns } from "./columns";
import { EditModal } from "../editModal";
import { DeleteModal } from "../deleteModal";

interface FarmersTableProps {
  data: Farmers[];
  reloadData?: () => void;
}

export function FarmersTable({ data, reloadData  }: FarmersTableProps) {
  const [openModal, setOpenModal] = useState(false);
  const [openModalDelete, setOpenModalDelete] = useState(false);
  const [selectedFarmer, setSelectedFarmer] = useState<Farmers | null>(null);

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedFarmer(null);
  };
  const handleEdit = (farmer: Farmers) => {
    setSelectedFarmer(farmer);
    setOpenModal(true);
  };
  const handleDelete = (farmer: Farmers) => {
    setSelectedFarmer(farmer);
    setOpenModalDelete(true);
  };

  return (
    <div className="bg-gray-900 shadow-2xl rounded-xl border border-gray-800 overflow-hidden">
      <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-6 py-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
        </div>
          <h3 className="text-xl text-center font-bold text-white">Agricultores</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider border-b border-gray-700"
                >
                  {typeof column.header === "string" ? column.header : "Header"}
                </th>
              ))}
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider border-b border-gray-700 w-32">
                Ações
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-700">
            {data.length > 0 ? (
              data.map((farmer, rowIndex) => (
                <tr
                  key={farmer._id}
                  className={`
                    ${rowIndex % 2 === 0 ? "bg-gray-900" : "bg-gray-800/50"}
                    hover:bg-gray-700/50 transition-all duration-200 group
                  `}
                >
                  {columns.map((column, colIndex) => (
                    <td
                      key={colIndex}
                      className="px-6 py-4 text-sm text-gray-200 group-hover:text-gray-100 transition-colors"
                    >
                      {typeof column.cell === "function"
                        ? column.cell({
                            row: { original: farmer },
                            getValue: () => "",
                          } as any)
                        : column.accessorKey
                        ? farmer[
                            column.accessorKey as keyof Farmers
                          ]?.toString()
                        : column.cell ?? ""}
                    </td>
                  ))}

                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(farmer)}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-all duration-200 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25"
                        title="Editar"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>

                      <button
                        onClick={() => handleDelete(farmer)}
                        disabled={farmer.active === true}
                        className={`
                        inline-flex items-center justify-center w-9 h-9 rounded-lg
                        ${
                          farmer.active === true
                            ? "bg-gray-600 cursor-not-allowed"
                            : "bg-red-600 hover:bg-red-500 hover:scale-110 hover:shadow-lg hover:shadow-red-500/25"
                        } 
                        text-white transition-all duration-200
                      `}
                        title={
                          farmer.active === false ? "Farmer inativo" : "Excluir"
                        }
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-6 py-12 text-center"
                >
                  <div className="flex flex-col items-center space-y-3">
                    <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-lg font-medium text-gray-300">
                        Nenhum farmer encontrado
                      </p>
                      <p className="text-sm text-gray-500">
                        Adicione farmers para vê-los aqui
                      </p>
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <EditModal
        modalOpen={openModal}
        data={selectedFarmer}
        onClose={() => {
          handleCloseModal();
          reloadData?.(); // recarrega a tabela
        }}
      />

      <DeleteModal
        modalOpen={openModalDelete}
        farmer={selectedFarmer}
        onClose={() => {
          setOpenModalDelete(false);
          reloadData?.();
        }}
      />
    </div>
  );
}
