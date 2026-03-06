import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEmpleadoInput } from './dto/create-empleado.input';
import { UpdateEmpleadoInput } from './dto/update-empleado.input';

@Injectable()
export class EmpleadosService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateEmpleadoInput) { return this.prisma.empleados.create({ data }); }
  
  findAll() { 
    return this.prisma.empleados.findMany({ include: { departamentos: true } }); 
  }
  
  findOne(id: number) { 
    return this.prisma.empleados.findUnique({ where: { id }, include: { departamentos: true } }); 
  }

  // Búsqueda por número de empleado (útil para el administrador)
  findByNumEmpleado(num_empleado: string) {
    return this.prisma.empleados.findUnique({
      where: { num_empleado },
      include: { departamentos: true }
    });
  }
  
  update(id: number, data: UpdateEmpleadoInput) { return this.prisma.empleados.update({ where: { id }, data }); }
  remove(id: number) { return this.prisma.empleados.delete({ where: { id } }); }
}