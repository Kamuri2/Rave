import { InputType, Field, Int, PartialType } from '@nestjs/graphql';
import { CreatePasesVisitaInput } from './create-pasesvisita.input';

@InputType()
export class UpdatePasesVisitaInput extends PartialType(CreatePasesVisitaInput) {
  @Field(() => Int)
  id: number;
}