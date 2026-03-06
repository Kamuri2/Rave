import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Visitante } from '../../visitantes/entities/visitante.entity';
import { UsuariosSistema } from '../../usuariosdelsistema/entities/usuariosdelsistema.entity';

@ObjectType()
export class PasesVisita {
  @Field(() => Int)
  id: number;

  @Field()
  qr_hash: string;

  @Field()
  expiracion: Date; // Usamos Date para manejar el datetime de Postgres

  @Field(() => Int)
  visitante_id: number;

  @Field(() => Int)
  autoriza_id: number; // El ID del usuario del sistema (guardia/admin) que le dio el pase

  // Relaciones
  @Field(() => Visitante, { nullable: true })
  visitantes?: Visitante;

  @Field(() => UsuariosSistema, { nullable: true })
  autorizador?: UsuariosSistema;
}