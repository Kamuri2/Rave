import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateCarreraInput {
  @Field()
  nombre: string;

  @Field()
  clave: string;
}