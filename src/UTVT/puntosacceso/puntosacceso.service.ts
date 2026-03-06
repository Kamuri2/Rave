import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePuntosAccesoInput } from './dto/create-puntosacceso.input';
import { UpdatePuntosAccesoInput } from './dto/update-puntosacceso.input';

@Injectable()
export class PuntosAccesoService {
  constructor(private prisma: PrismaService) {}

  create(data: CreatePuntosAccesoInput) {
    return this.prisma.puntos_acceso.create({ data });
  }

  findAll() {
    return this.prisma.puntos_acceso.findMany();
  }

  findOne(id: number) {
    return this.prisma.puntos_acceso.findUnique({ where: { id } });
  }

  update(id: number, data: UpdatePuntosAccesoInput) {
    return this.prisma.puntos_acceso.update({ 
      where: { id }, 
      data 
    });
  }

  remove(id: number) {
    return this.prisma.puntos_acceso.delete({ where: { id } });
  }
}