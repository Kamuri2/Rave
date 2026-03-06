import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UsuariosSistemaService } from './usuariosdelsistema.service';
import { UsuariosSistema } from './entities/usuariosdelsistema.entity';
import { CreateUsuariosSistemaInput } from './dto/create-usuariosdelsistema.input';
import { UpdateUsuariosSistemaInput } from './dto/update-usuariosdelsistema.input';

@Resolver(() => UsuariosSistema)
export class UsuariosSistemaResolver {
  constructor(private readonly usuariosService: UsuariosSistemaService) {}

  @Mutation(() => UsuariosSistema)
  createUsuariosSistema(@Args('createUsuariosSistemaInput') createInput: CreateUsuariosSistemaInput) {
    return this.usuariosService.create(createInput);
  }

  @Query(() => [UsuariosSistema], { name: 'usuarios' })
  findAll() {
    return this.usuariosService.findAll();
  }

  @Query(() => UsuariosSistema, { name: 'usuario', nullable: true })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.usuariosService.findOne(id);
  }

  @Query(() => UsuariosSistema, { name: 'login', nullable: true })
  login(@Args('username') username: string) {
    return this.usuariosService.findByUsername(username);
  }

  @Mutation(() => UsuariosSistema)
  updateUsuariosSistema(@Args('updateUsuariosSistemaInput') updateInput: UpdateUsuariosSistemaInput) {
    return this.usuariosService.update(updateInput.id_usuario, updateInput);
  }

  @Mutation(() => UsuariosSistema)
  removeUsuariosSistema(@Args('id', { type: () => Int }) id: number) {
    return this.usuariosService.remove(id);
  }
}