"use client"

import { useEffect, useState } from "react"
import api from "../services/api"

export default function Funcionarios() {
  const [funcionarios, setFuncionarios] = useState([])

  async function carregarFuncionarios() {
    try {
      const response = await api.get("/funcionarios")
      setFuncionarios(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    carregarFuncionarios()
  }, [])

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Funcionários
        </h1>

        {funcionarios.length === 0 ? (
          <div className="text-center text-gray-500 text-lg">
            Nenhum funcionário encontrado.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {funcionarios.map((funcionario) => (
              <div
                key={funcionario.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-200"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4">
                  <span className="text-2xl">👤</span>
                </div>

                <h2 className="text-2xl font-semibold text-center text-gray-800">
                  {funcionario.nome}
                </h2>

                <div className="mt-5 space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-500">Cargo:</span>
                    <span className="text-gray-700">{funcionario.cargo}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-medium text-gray-500">Salário:</span>
                    <span className="font-bold text-green-600">
                      R$ {Number(funcionario.salario).toLocaleString("pt-BR", {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}