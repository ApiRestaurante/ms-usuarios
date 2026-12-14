import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SeedService } from './seed.service';
import { MS_USUARIOS } from '@apirestaurante/contracts';

@Controller()
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @MessagePattern({ cmd: MS_USUARIOS.PATTERNS.Seed.LOAD })
  load() {
    console.log('ms-usuarios: load usuarios')
    return this.seedService.load();
  }

 
}
