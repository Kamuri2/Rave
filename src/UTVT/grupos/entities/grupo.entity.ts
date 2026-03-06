import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Carrera } from '../../carreras/entities/carrera.entity';

@ObjectType()
export class Grupo {
  @Field(() => Int)
  id_grupo: number;

  @Field()
  nombre: string;

  @Field(() => Int)
  semestre: number;

  @Field(() => Int)
  carrera_id: number;

  // Relación con carreras
  @Field(() => Carrera, { nullable: true })
  carreras?: Carrera;
}