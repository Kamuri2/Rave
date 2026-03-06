import { CreateUsuariosSistemaInput } from './create-usuariosdelsistema.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateUsuariosSistemaInput extends PartialType(CreateUsuariosSistemaInput) {
  @Field(() => Int)
  id_usuario: number;
}