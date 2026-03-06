import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGrupoInput } from './dto/create-grupo.input';
import { UpdateGrupoInput } from './dto/update-grupo.input';

@Injectable()
export class GruposService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateGrupoInput) { return this.prisma.grupos.create({ data }); }
  
  findAll() { 
    return this.prisma.grupos.findMany({ include: { carreras: true } }); 
  }
  
  findOne(id_grupo: number) { 
    return this.prisma.grupos.findUnique({ where: { id: id_grupo }, include: { carreras: true } }); 
  }
  
  update(id_grupo: number, data: UpdateGrupoInput) { 
    return this.prisma.grupos.update({ where: { id: id_grupo }, data }); 
  }
  
  remove(id_grupo: number) { 
    return this.prisma.grupos.delete({ where: { id: id_grupo } }); 
  }
}