"use client";

import { useState, useEffect, useCallback } from "react";
import { AddModal } from "@/components/addModal";
import { FarmersTable } from "@/components/Table/dataTable";
import { Farmers } from "@/type/FarmersType";
import { FormButton } from "@/components/formButton";

export default function Home() {
  const [data, setData] = useState<Farmers[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadFarmers = useCallback(() => {
    fetch("http://localhost:3333/farmer")
      .then((res) => res.json())
      .then((farmers) => setData(farmers))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    loadFarmers();
  }, [loadFarmers]);

  return (
    <div className="container mx-auto py-10 bg-gray-700 h-full w-full">
      <div className="p-6">
        <FormButton variant="primary" onClick={() => setIsModalOpen(true)}>
          Adicionar Agricultor +
        </FormButton>

        <AddModal
          modalOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            loadFarmers(); 
          }}
        />
      </div>

      <FarmersTable
        data={data}
       reloadData={loadFarmers}
      />
    </div>
  );
}
