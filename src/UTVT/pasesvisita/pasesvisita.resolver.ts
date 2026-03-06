import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { PasesVisitaService } from './pasesvisita.service';
import { PasesVisita } from './entities/pasesvisita.entity';
import { CreatePasesVisitaInput } from './dto/create-pasesvisita.input';
import { UpdatePasesVisitaInput } from './dto/update-pasesvisita.input';

@Resolver(() => PasesVisita)
export class PasesVisitaResolver {
  constructor(private readonly pasesVisitaService: PasesVisitaService) {}

  @Mutation(() => PasesVisita)
  createPaseVisita(@Args('createPasesVisitaInput') data: CreatePasesVisitaInput) { return this.pasesVisitaService.create(data); }

  @Query(() => [PasesVisita], { name: 'pasesVisita' })
  findAll() { return this.pasesVisitaService.findAll(); }

  @Query(() => PasesVisita, { name: 'paseVisita', nullable: true })
  findOne(@Args('id', { type: () => Int }) id: number) { return this.pasesVisitaService.findOne(id); }

  // Query para que la app valide pases de visitantes
  @Query(() => PasesVisita, { name: 'validarPaseQR', nullable: true })
  validarPaseQR(@Args('qr_hash', { type: () => String }) qr_hash: string) {
    return this.pasesVisitaService.validarPaseHash(qr_hash);
  }

  @Mutation(() => PasesVisita)
  updatePaseVisita(@Args('updatePasesVisitaInput') data: UpdatePasesVisitaInput) { return this.pasesVisitaService.update(data.id, data); }

  @Mutation(() => PasesVisita)
  removePaseVisita(@Args('id', { type: () => Int }) id: number) { return this.pasesVisitaService.remove(id); }
}