import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCarreraInput } from './dto/create-carrera.input';
import { UpdateCarreraInput } from './dto/update-carrera.input';

@Injectable()
export class CarrerasService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateCarreraInput) { return this.prisma.carreras.create({ data }); }
  findAll() { return this.prisma.carreras.findMany(); }
  findOne(id: number) { return this.prisma.carreras.findUnique({ where: { id } }); }
  update(id: number, data: UpdateCarreraInput) { return this.prisma.carreras.update({ where: { id }, data }); }
  remove(id: number) { return this.prisma.carreras.delete({ where: { id } }); }
}