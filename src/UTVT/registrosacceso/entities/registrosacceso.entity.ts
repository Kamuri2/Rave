import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class RegistrosAcceso {
  @Field(() => Int)
  id: number;

  @Field()
  fecha_hora: Date;

  @Field(() => Boolean)
  concedido: boolean;

  @Field({ nullable: true })
  motivo_rechazo?: string; // Ej: "Sanción activa", "Pase expirado"

  @Field(() => Int)
  punto_id: number;

  @Field(() => Int)
  usuario_id: number; // El guardia o sistema que supervisó la entrada

  @Field(() => Int, { nullable: true })
  credencial_id?: number; // Lleno si fue un alumno/empleado

  @Field(() => Int, { nullable: true })
  pase_id?: number; // Lleno si fue un visitante
}