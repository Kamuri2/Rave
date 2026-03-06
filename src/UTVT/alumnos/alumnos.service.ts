import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAlumnoInput } from './dto/create-alumno.input';
import { UpdateAlumnoInput } from './dto/update-alumno.input';

@Injectable()
export class AlumnosService {
  constructor(private prisma: PrismaService) {}

  // Crea un alumno nuevo en Postgres
 // Crea un alumno nuevo en Postgres
  async create(createAlumnoInput: CreateAlumnoInput) {
    return this.prisma.alumnos.create({
      data: {
        matricula: createAlumnoInput.matricula,
        nombre_completo: createAlumnoInput.nombre_completo,
        
        // Aquí conectamos el nombre de tu Input con el nombre real de tu columna
        grupo_id: createAlumnoInput.id_grupo, 
        
        // Si no mandan estado desde el formulario, le ponemos 'Activo' por defecto
        estado_academico: createAlumnoInput.estado_academico || 'Activo', 
      },
    });
  }

  // Trae a todos los alumnos con sus credenciales y grupo
  async findAll() {
    return this.prisma.alumnos.findMany({
      include: {
        credenciales: true,
        grupos: true,
      },
    });
  }

  // Busca por matrícula (la clave para tu app móvil)
  async findOne(matricula: string) {
    return this.prisma.alumnos.findUnique({
      where: { matricula },
      include: {
        credenciales: {
          where: { estado: 'Activo' },
        },
        grupos: true,
      },
    });
  }

  // Actualiza los datos usando el id_alumno
  async update(id_alumno: number, updateAlumnoInput: UpdateAlumnoInput) {
    return this.prisma.alumnos.update({
      where: { id: id_alumno }, // <-- Le decimos: "busca en tu columna 'id' este valor"
      data: updateAlumnoInput,
    });
  }

  // Elimina un registro
  async remove(id_alumno: number) {
    return this.prisma.alumnos.delete({
      where: { id: id_alumno }, // <-- Y aquí también
    });
  }
}