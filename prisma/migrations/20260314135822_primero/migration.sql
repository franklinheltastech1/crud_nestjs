-- CreateEnum
CREATE TYPE "Rol" AS ENUM ('ADMIN', 'USER');

-- CreateEnum
CREATE TYPE "EstadoProyecto" AS ENUM ('Activo', 'Completo', 'Archivado');

-- CreateEnum
CREATE TYPE "EstadoTarea" AS ENUM ('Pendiente', 'EnProgreso', 'Completo');

-- CreateEnum
CREATE TYPE "Prioridad" AS ENUM ('Bajo', 'Medio', 'Alto', 'Urgente');

-- CreateTable
CREATE TABLE "usuarios" (
    "email" TEXT NOT NULL,
    "contrasena" TEXT NOT NULL,
    "rol" "Rol" NOT NULL DEFAULT 'USER',

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("email")
);

-- CreateTable
CREATE TABLE "proyectos" (
    "cod_proy" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "estado" "EstadoProyecto" NOT NULL DEFAULT 'Activo',
    "creador_email" TEXT NOT NULL,

    CONSTRAINT "proyectos_pkey" PRIMARY KEY ("cod_proy")
);

-- CreateTable
CREATE TABLE "tareas" (
    "cod_tarea" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "estado" "EstadoTarea" NOT NULL DEFAULT 'Pendiente',
    "prioridad" "Prioridad" NOT NULL DEFAULT 'Medio',
    "proyecto_cod_proy" INTEGER NOT NULL,
    "asignado_email" TEXT NOT NULL,

    CONSTRAINT "tareas_pkey" PRIMARY KEY ("cod_tarea")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_email_key" ON "usuarios"("email");

-- AddForeignKey
ALTER TABLE "proyectos" ADD CONSTRAINT "proyectos_creador_email_fkey" FOREIGN KEY ("creador_email") REFERENCES "usuarios"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tareas" ADD CONSTRAINT "tareas_proyecto_cod_proy_fkey" FOREIGN KEY ("proyecto_cod_proy") REFERENCES "proyectos"("cod_proy") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tareas" ADD CONSTRAINT "tareas_asignado_email_fkey" FOREIGN KEY ("asignado_email") REFERENCES "usuarios"("email") ON DELETE RESTRICT ON UPDATE CASCADE;
