import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Credenciale } from '../../credenciales/entities/credenciale.entity';
import { Grupo } from '../../grupos/entities/grupo.entity';

@ObjectType()
export class Alumno {
  @Field(() => Int)
  id_alumno: number;

  @Field()
  matricula: string;

  @Field()
  nombre_completo: string;

  @Field(() => Int) // Es útil tenerlo por si necesitas el ID directo del grupo
  id_grupo: number;

  @Field({ nullable: true }) // ¡ESTE ES EL QUE FALTABA!
  estado_academico?: string;

  // Estas líneas están perfectas, permiten traer los datos relacionados
  @Field(() => [Credenciale], { nullable: 'itemsAndList' })
  credenciales?: Credenciale[];

  @Field(() => Grupo)
  grupos: Grupo;
}