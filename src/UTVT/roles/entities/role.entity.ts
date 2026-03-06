import { ObjectType, Field, Int } from '@nestjs/graphql';
import { UsuariosSistema } from '../../usuariosdelsistema/entities/usuariosdelsistema.entity';

@ObjectType()
export class Role {
  @Field(() => Int)
  id: number;

  @Field()
  nombre_rol: string;

  // Opcional pero recomendado: Permite ver qué usuarios tienen este rol
  @Field(() => [UsuariosSistema], { nullable: 'itemsAndList' })
  usuarios?: UsuariosSistema[];
}