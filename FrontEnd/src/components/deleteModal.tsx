"use client";

import { Farmers } from "@/type/FarmersType";
import { FormButton } from "./formButton";
import toast from "react-hot-toast";

interface DeleteModalProps {
  farmer: Farmers | null;
  modalOpen: boolean;
  onClose: () => void;
  onDeleted?: () => void; 
}

export const DeleteModal = ({
  farmer,
  modalOpen,
  onClose,
  onDeleted,
}: DeleteModalProps) => {
  if (!modalOpen || !farmer) return null;

  const handleDelete = async () => {
    try {
      const response = await fetch(
        `http://localhost:3333/farmer/${farmer._id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message || "Erro ao deletar farmer");
        return;
      }

      toast.success("Farmer excluído com sucesso!");
      onDeleted?.();
      onClose();
    } catch (error: any) {
      toast.error(error.message || "Erro ao deletar farmer");
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleBackdropClick}
      />

      <div className="relative bg-gray-900 rounded-xl shadow-2xl border border-gray-700 w-full max-w-md p-6 z-10">
        <h2 className="text-xl font-bold text-white mb-4">Confirmação</h2>
        <p className="text-gray-200 mb-6">
          Tem certeza que deseja excluir o Agricultor{" "}
          <strong>{farmer.fullName}</strong>?
        </p>

        <div className="flex justify-end space-x-3">
          <FormButton onClick={onClose} variant="primary">
            Cancelar
          </FormButton>
          <FormButton onClick={handleDelete} variant="secondary">
            Excluir
          </FormButton>
        </div>
      </div>
    </div>
  );
};
