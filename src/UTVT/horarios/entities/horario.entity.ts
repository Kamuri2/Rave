import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Horario {
  @Field(() => Int)
  id: number;

  @Field()
  dia_semana: string; // Ej: "Lunes", "Martes"

  @Field()
  hora_entrada: string; // Ej: "07:00:00"

  @Field()
  hora_salida: string; // Ej: "15:00:00"

  @Field(() => Int)
  grupo_id: number;
}