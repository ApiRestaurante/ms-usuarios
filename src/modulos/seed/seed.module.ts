import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { UsuarioModule } from '../usuario/usuario.module';

@Module({
  controllers: [SeedController],
  providers: [SeedService],
  imports: [UsuarioModule]
})
export class SeedModule {}
