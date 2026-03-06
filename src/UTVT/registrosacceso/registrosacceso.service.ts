import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRegistrosAccesoInput } from './dto/create-registrosacceso.input';
import { UpdateRegistrosAccesoInput } from './dto/update-registrosacceso.input';

@Injectable()
export class RegistrosAccesoService {
  constructor(private prisma: PrismaService) {}

  // Esta es la función que usa tu Resolver para crear un nuevo registro
  registrarIntento(data: CreateRegistrosAccesoInput) {
    return this.prisma.registros_acceso.create({ data });
  }

  // Trae la bitácora ordenada por los accesos más recientes
  findAll() {
    return this.prisma.registros_acceso.findMany({
      orderBy: { fecha_hora: 'desc' },
      take: 100, // Limitamos a 100 para no saturar la consulta inicial del panel
      include: {
        // Opcional: Esto ayuda a traer los datos relacionados si la app web los pide
        // punto_acceso: true,
        // usuarios_sistema: true
      }
    });
  }

  findOne(id: number) {
    return this.prisma.registros_acceso.findUnique({ 
      where: { id } 
    });
  }

  update(id: number, data: UpdateRegistrosAccesoInput) {
    return this.prisma.registros_acceso.update({
      where: { id },
      data
    });
  }

  remove(id: number) {
    return this.prisma.registros_acceso.delete({ 
      where: { id } 
    });
  }
}