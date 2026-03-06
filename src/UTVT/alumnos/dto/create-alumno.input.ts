import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreateAlumnoInput {
  @Field()
  matricula: string; //

  @Field()
  nombre_completo: string; //

  @Field(() => Int)
  id_grupo: number; //

  @Field({ nullable: true })
  estado_academico?: string; //
}