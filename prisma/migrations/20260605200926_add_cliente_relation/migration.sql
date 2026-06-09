/*
  Warnings:

  - Added the required column `clienteId` to the `Tarefa` table without a default value. This is not possible if the table is not empty.

*/
-- Clear existing tarefas that have no clienteId (dev environment data reset)
TRUNCATE TABLE "Tarefa";

-- AlterTable
ALTER TABLE "Tarefa" ADD COLUMN     "clienteId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Cliente" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Cliente_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Cliente_email_key" ON "Cliente"("email");

-- AddForeignKey
ALTER TABLE "Tarefa" ADD CONSTRAINT "Tarefa_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "Cliente"("id") ON DELETE CASCADE ON UPDATE CASCADE;
