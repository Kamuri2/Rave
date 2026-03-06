import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { PuntosAccesoService } from './puntosacceso.service';
import { PuntosAcceso } from './entities/puntosacceso.entity';
import { CreatePuntosAccesoInput } from './dto/create-puntosacceso.input';
import { UpdatePuntosAccesoInput } from './dto/update-puntosacceso.input';

@Resolver(() => PuntosAcceso)
export class PuntosAccesoResolver {
  constructor(private readonly puntosAccesoService: PuntosAccesoService) {}

  @Mutation(() => PuntosAcceso)
  createPuntoAcceso(@Args('createPuntosAccesoInput') data: CreatePuntosAccesoInput) {
    return this.puntosAccesoService.create(data);
  }

  @Query(() => [PuntosAcceso], { name: 'puntosAcceso' })
  findAll() {
    return this.puntosAccesoService.findAll();
  }

  @Query(() => PuntosAcceso, { name: 'puntoAcceso', nullable: true })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.puntosAccesoService.findOne(id);
  }

  @Mutation(() => PuntosAcceso)
  updatePuntoAcceso(@Args('updatePuntosAccesoInput') data: UpdatePuntosAccesoInput) {
    return this.puntosAccesoService.update(data.id, data);
  }

  @Mutation(() => PuntosAcceso)
  removePuntoAcceso(@Args('id', { type: () => Int }) id: number) {
    return this.puntosAccesoService.remove(id);
  }
}