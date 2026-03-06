import { Module } from '@nestjs/common';
import { UsuariosSistemaService } from './usuariosdelsistema.service';
import { UsuariosSistemaResolver } from './usuariosdelsistema.resolver';

@Module({
  providers: [UsuariosSistemaResolver, UsuariosSistemaService],
})
export class UsuariosdelsistemaModule {}
