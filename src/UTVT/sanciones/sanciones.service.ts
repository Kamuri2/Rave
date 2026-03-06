import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSancionInput } from './dto/create-sancione.input';
import { UpdateSancionInput } from './dto/update-sancione.input';

@Injectable()
export class SancionesService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateSancionInput) {
    return this.prisma.sanciones.create({ data });
  }

  findAll() {
    return this.prisma.sanciones.findMany();
  }

  findOne(id: number) {
    return this.prisma.sanciones.findUnique({ where: { id } });
  }

  // 🔥 FUNCIÓN CLAVE PARA DENEGAR EL ACCESO 🔥
  findActivasByAlumno(alumno_id: number) {
    return this.prisma.sanciones.findMany({
      where: { 
        alumno_id: alumno_id,
        bloquea_acceso: true 
      }
    });
  }

  update(id: number, data: UpdateSancionInput) {
    return this.prisma.sanciones.update({ where: { id }, data });
  }

  remove(id: number) {
    return this.prisma.sanciones.delete({ where: { id } });
  }
}