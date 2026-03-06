import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Credenciale {
  @Field(() => Int)
  id: number;

  @Field()
  qr_hash: string;

  // GraphQL maneja las fechas automáticamente con Date
  @Field()
  vencimiento: Date;

  @Field()
  estado: string; // Ej: "Activo", "Inactivo", "Robado"

  @Field(() => Int, { nullable: true })
  alumno_id?: number;

  @Field(() => Int, { nullable: true })
  empleado_id?: number;
}