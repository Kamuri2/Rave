import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreateHorarioInput {
  @Field()
  dia_semana: string;

  @Field()
  hora_entrada: string;

  @Field()
  hora_salida: string;

  @Field(() => Int)
  grupo_id: number;
}