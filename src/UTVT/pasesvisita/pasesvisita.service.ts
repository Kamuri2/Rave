import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePasesVisitaInput } from './dto/create-pasesvisita.input';
import { UpdatePasesVisitaInput } from './dto/update-pasesvisita.input';

@Injectable()
export class PasesVisitaService {
  constructor(private prisma: PrismaService) {}

  create(data: CreatePasesVisitaInput) { return this.prisma.pases_visita.create({ data }); }
  
  findAll() { 
    return this.prisma.pases_visita.findMany({ include: { visitantes: true } }); 
  }
  
  findOne(id: number) { 
    return this.prisma.pases_visita.findUnique({ where: { id }, include: { visitantes: true } }); 
  }

  // 🔥 FUNCIÓN PARA ESCANEAR PASES TEMPORALES 🔥
  // Verifica que el pase exista y que la fecha actual sea menor a la expiración
  async validarPaseHash(qr_hash: string) {
    const ahora = new Date();
    return this.prisma.pases_visita.findFirst({
      where: {
        qr_hash: qr_hash,
        expiracion: { gt: ahora } // "gt" significa "greater than" (mayor que la fecha actual)
      },
      include: { visitantes: true }
    });
  }

  update(id: number, data: UpdatePasesVisitaInput) { return this.prisma.pases_visita.update({ where: { id }, data }); }
  remove(id: number) { return this.prisma.pases_visita.delete({ where: { id } }); }
}