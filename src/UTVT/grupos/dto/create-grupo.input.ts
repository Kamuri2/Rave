import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreateGrupoInput {
  @Field()
  nombre: string;

  @Field(() => Int)
  semestre: number;

  @Field(() => Int)
  carrera_id: number;
}