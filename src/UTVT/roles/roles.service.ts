import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRoleInput } from './dto/create-role.input';
import { UpdateRoleInput } from './dto/update-role.input';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateRoleInput) {
    return this.prisma.roles.create({ data });
  }

  async findAll() {
    return this.prisma.roles.findMany();
  }

  async findOne(id: number) {
    return this.prisma.roles.findUnique({ where: { id } });
  }

  async update(id: number, data: UpdateRoleInput) {
    return this.prisma.roles.update({ where: { id }, data });
  }

  async remove(id: number) {
    return this.prisma.roles.delete({ where: { id } });
  }
}