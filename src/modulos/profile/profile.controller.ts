import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ProfileService } from './profile.service';
import { CreateProfileDto, MS_USUARIOS } from '@apirestaurante/contracts';

@Controller()
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @MessagePattern(MS_USUARIOS.PATTERNS.Profile.CREAR)
  create(@Payload() createProfileDto: CreateProfileDto) {
    return this.profileService.create(createProfileDto,);
  }

  @MessagePattern(MS_USUARIOS.PATTERNS.Profile.LISTAR)
  findAll() {
    return this.profileService.findAll();
  }

  @MessagePattern(MS_USUARIOS.PATTERNS.Profile.OBTENER)
  findOne(@Payload() id: number) {
    return this.profileService.findOne(id);
  }

  
  @MessagePattern(MS_USUARIOS.PATTERNS.Profile.ELIMINAR)
  remove(@Payload() id: number) {
    return this.profileService.remove(id);
  }
}
