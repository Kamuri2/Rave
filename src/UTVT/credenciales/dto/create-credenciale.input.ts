import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreateCredencialeInput {
  @Field()
  qr_hash: string;

  @Field()
  vencimiento: Date;

  @Field()
  estado: string;

  @Field(() => Int, { nullable: true })
  alumno_id?: number;

  @Field(() => Int, { nullable: true })
  empleado_id?: number;
}