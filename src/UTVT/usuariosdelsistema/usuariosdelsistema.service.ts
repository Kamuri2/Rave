import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUsuariosSistemaInput } from './dto/create-usuariosdelsistema.input';
import { UpdateUsuariosSistemaInput } from './dto/update-usuariosdelsistema.input';

@Injectable()
export class UsuariosSistemaService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateUsuariosSistemaInput) {
    return this.prisma.usuarios_sistema.create({ data });
  }

  async findAll() {
    return this.prisma.usuarios_sistema.findMany({
      include: { roles: true, alumnos: true }
    });
  }

  async findOne(id_usuario: number) {
    return this.prisma.usuarios_sistema.findUnique({
      where: { id: id_usuario }, // <-- Le decimos: "busca en tu columna 'id' este valor"
      include: { roles: true, alumnos: true }
    });
  }

  // Clave para el Login (Este está bien porque busca por username)
  async findByUsername(username: string) {
    return this.prisma.usuarios_sistema.findUnique({
      where: { username },
      include: { roles: true }
    });
  }

  async update(id_usuario: number, data: UpdateUsuariosSistemaInput) {
    return this.prisma.usuarios_sistema.update({
      where: { id: id_usuario }, // <-- Mismo cambio aquí
      data
    });
  }

  async remove(id_usuario: number) {
    return this.prisma.usuarios_sistema.delete({ 
      where: { id: id_usuario }  // <-- Y aquí
    });
  }
}