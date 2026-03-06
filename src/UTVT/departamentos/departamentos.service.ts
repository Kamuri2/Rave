import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDepartamentoInput } from './dto/create-departamento.input';
import { UpdateDepartamentoInput } from './dto/update-departamento.input';

@Injectable()
export class DepartamentosService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateDepartamentoInput) { return this.prisma.departamentos.create({ data }); }
  findAll() { return this.prisma.departamentos.findMany(); }
  findOne(id: number) { return this.prisma.departamentos.findUnique({ where: { id } }); }
  update(id: number, data: UpdateDepartamentoInput) { return this.prisma.departamentos.update({ where: { id }, data }); }
  remove(id: number) { return this.prisma.departamentos.delete({ where: { id } }); }
}