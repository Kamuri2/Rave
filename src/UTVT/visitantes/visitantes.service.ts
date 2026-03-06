import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVisitanteInput } from './dto/create-visitante.input';
import { UpdateVisitanteInput } from './dto/update-visitante.input';

@Injectable()
export class VisitantesService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateVisitanteInput) { return this.prisma.visitantes.create({ data }); }
  findAll() { return this.prisma.visitantes.findMany(); }
  findOne(id: number) { return this.prisma.visitantes.findUnique({ where: { id } }); }
  update(id: number, data: UpdateVisitanteInput) { return this.prisma.visitantes.update({ where: { id }, data }); }
  remove(id: number) { return this.prisma.visitantes.delete({ where: { id } }); }
}