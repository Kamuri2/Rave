import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHorarioInput } from './dto/create-horario.input';
import { UpdateHorarioInput } from './dto/update-horario.input';

@Injectable()
export class HorariosService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateHorarioInput) {
    return this.prisma.horarios.create({ data });
  }

  findAll() {
    return this.prisma.horarios.findMany();
  }

  findOne(id: number) {
    return this.prisma.horarios.findUnique({ 
      where: { id } 
    });
  }

  update(id: number, data: UpdateHorarioInput) {
    return this.prisma.horarios.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.horarios.delete({ 
      where: { id } 
    });
  }
}