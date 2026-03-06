import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCredencialeInput } from './dto/create-credenciale.input';
import { UpdateCredencialeInput } from './dto/update-credenciale.input';

@Injectable()
export class CredencialesService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateCredencialeInput) { 
    return this.prisma.credenciales.create({ data }); 
  }
  
  findAll() { 
    return this.prisma.credenciales.findMany(); 
  }
  
  findOne(id: number) { 
    return this.prisma.credenciales.findUnique({ where: { id } }); 
  }

  // 🔥 LA FUNCIÓN CLAVE PARA TU ESCÁNER QR 🔥
  findByHash(qr_hash: string) {
    return this.prisma.credenciales.findFirst({
      where: { 
        qr_hash: qr_hash,
        estado: 'Activo' // Solo devuelve datos si la credencial sirve
      }
    });
  }
  
  update(id: number, data: UpdateCredencialeInput) { 
    return this.prisma.credenciales.update({ where: { id }, data }); 
  }
  
  remove(id: number) { 
    return this.prisma.credenciales.delete({ where: { id } }); 
  }
}