import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class PuntosAcceso {
  @Field(() => Int)
  id: number;

  @Field()
  ubicacion: string; // Ej: "Puerta Principal", "Edificio A"

  @Field()
  tipo: string; // Ej: "Torniquete", "Puerta Peatonal"
}