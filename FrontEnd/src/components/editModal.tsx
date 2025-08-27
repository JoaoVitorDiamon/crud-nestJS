"use client";

import { useEffect, useState } from "react";
import { Farmers } from "@/type/FarmersType";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput } from "./formInput";
import { StatusSelect } from "./statusSelect";
import { FormButton } from "./formButton";
import toast from "react-hot-toast";
import { farmerSchema } from "@/type/FarmerSchema";

interface EditModalProps {
  data: Farmers | null;
  modalOpen: boolean;
  onClose: () => void;
}

type FarmerFormData = z.infer<typeof farmerSchema>;

export const EditModal = ({ data, modalOpen, onClose }: EditModalProps) => {
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FarmerFormData>({
    resolver: zodResolver(farmerSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      active: false,
      birthDate: "",
      cpf: "",
    },
  });

  useEffect(() => {
    if (data) {
      reset({
        fullName: data.fullName || "",
        phone: data.phone || "",
        active: data.active ?? false,
        birthDate: data.birthDate
          ? new Date(data.birthDate).toISOString().substring(0, 10)
          : "",
        cpf: data.cpf || "",
      });
    }
  }, [data, reset]);

  const onSubmit = async (formData: FarmerFormData) => {
    if (!data?._id) return;

    try {
      setApiError(null);
      const response = await fetch(`http://localhost:3333/farmer/${data._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setApiError(
          errorData.message || "Erro desconhecido ao atualizar farmer"
        );
        return;
      }

      toast.success("Farmer atualizado com sucesso!");
      onClose();
      reset();
    } catch (error: any) {
      setApiError(error.message || "Erro ao atualizar farmer");
      toast.error(error.message || "Erro ao atualizar farmer");
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      reset();
      onClose();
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
            <h2 className="text-xl font-bold text-white">Editar Farmer</h2>
            <p className="text-blue-100 text-sm">ID: {data?._id}</p>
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
              disabled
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
              <FormButton
                type="button"
                onClick={() => {
                  reset();
                  onClose();
                  setApiError(null);
                }}
                variant="secondary"
              >
                Cancelar
              </FormButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
