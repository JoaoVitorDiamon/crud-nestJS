import { ColumnDef } from "@tanstack/react-table"
import { Farmers } from "@/type/FarmersType"

export type FarmerColumnDef = ColumnDef<Farmers, any> & {
  accessorKey?: keyof Farmers
}

export const columns: FarmerColumnDef[] = [
  {
    accessorKey: "fullName",
    header: "Nome",
    cell: ({ row }) => row.original.fullName,
  },
  {
    accessorKey: "cpf",
    header: "CPF",
    cell: ({ row }) => row.original.cpf,
  },
  {
    accessorKey: "birthDate",
    header: "Nascimento",
    cell: ({ row }) =>
      new Date(row.original.birthDate).toLocaleDateString("pt-BR"),
  },
  {
    accessorKey: "phone",
    header: "Telefone",
    cell: ({ row }) => row.original.phone,
  },
  {
    accessorKey: "active",
    header: "Status",
    cell: ({ row }) => row.original.active === true ? "Ativo" : "Inativo",
  },
]
