import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreateUsuariosSistemaInput {
  @Field()
  username: string;

  @Field()
  password: string; // En el futuro le agregaremos hashing

  @Field(() => Int)
  rol_id: number;

  @Field(() => Int, { nullable: true })
  alumno_id?: number;

  @Field(() => Int, { nullable: true })
  empleado_id?: number;

  @Field(() => Int, { nullable: true })
  visitante_id?: number;
}