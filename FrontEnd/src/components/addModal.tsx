"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormInput } from "./formInput";
import { StatusSelect } from "./statusSelect";
import { FormButton } from "./formButton";
import { farmerSchema } from "@/type/FarmerSchema";

interface EditModalProps {
  modalOpen: boolean;
  onClose: () => void;
}

type FarmerFormData = z.infer<typeof farmerSchema>;

export const AddModal = ({ modalOpen, onClose }: EditModalProps) => {
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FarmerFormData>({
    resolver: zodResolver(farmerSchema),
  });

  const onSubmit = async (formData: FarmerFormData) => {
    try {
      const response = await fetch("http://localhost:3333/farmer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        setApiError(data.message || "Erro desconhecido");
        return;
      }
      reset();
      onClose();

    } catch (error: any) {
      setApiError(error.message || "Erro ao salvar farmer");
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
      reset();
      setApiError(null);
    }
  };

  if (!modalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleBackdropClick}
      />

      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="relative bg-gray-900 rounded-xl shadow-2xl border border-gray-700 w-full max-w-lg">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 rounded-t-xl">
            <h2 className="text-xl font-bold text-white">Adicionar Farmer</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
            <FormInput
              label="Nome Completo"
              placeholder="Digite o nome completo"
              register={register("fullName")}
              error={errors.fullName}
            />

            <FormInput
              label="CPF"
              placeholder="Digite o CPF"
              register={register("cpf")}
              error={errors.cpf}
            />

            <FormInput
              label="Data de Nascimento"
              type="date"
              placeholder="Digite a Data de Nascimento"
              register={register("birthDate")}
              error={errors.birthDate}
            />

            <FormInput
              label="Telefone"
              placeholder="Digite o telefone"
              register={register("phone")}
              error={errors.phone}
            />

            <StatusSelect
              register={register("active", { setValueAs: (v) => v === "true" })}
              error={errors.active}
            />
            {apiError && (
              <p className="text-red-400 text-sm mt-2">{apiError}</p>
            )}

            <div className="bg-gray-800 px-6 py-4 rounded-b-xl flex justify-end space-x-3 mt-6">
              <FormButton type="submit" variant="primary">
                Salvar
              </FormButton>
              <FormButton type="button" onClick={onClose} variant="secondary">
                Cancelar
              </FormButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
