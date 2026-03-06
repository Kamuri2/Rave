import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Role } from '../../roles/entities/role.entity';
import { Alumno } from '../../alumnos/entities/alumno.entity';

@ObjectType()
export class UsuariosSistema {
  @Field(() => Int)
  id_usuario: number;

  @Field()
  username: string;

  @Field(() => Int)
  rol_id: number;

  @Field(() => Int, { nullable: true })
  alumno_id?: number;

  @Field(() => Int, { nullable: true })
  empleado_id?: number;

  @Field(() => Int, { nullable: true })
  visitante_id?: number;

  // Relaciones para consultas profundas
  @Field(() => Role, { nullable: true })
  roles?: Role;

  @Field(() => Alumno, { nullable: true })
  alumnos?: Alumno;
}