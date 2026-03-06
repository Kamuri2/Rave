import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreateEmpleadoInput {
  @Field()
  num_empleado: string;

  @Field()
  nombre_completo: string;

  @Field(() => Int)
  depto_id: number;
}