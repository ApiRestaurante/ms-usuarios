import { CreateProfileDto, IProfile } from '@apirestaurante/contracts';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Profile } from './entities/profile.entity';
import { Repository } from 'typeorm';
import { Usuario } from '../usuario/entities/usuario.entity';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(Profile)
    private readonly profileRepository: Repository<Profile>
  ){
    
  }

  getProfileEntity(profile: IProfile){
    return this.profileRepository.create(profile)
  }
  async create(createProfileDto: CreateProfileDto) {
    const profileEntity = this.profileRepository.create(createProfileDto)
    // profileEntity.usuario = usuarioDB
    // if (usuario)
    //   profileDB.usuario = usuario
    // console.log(profileDB)
    //Realizar comprobaciones sobre las propiedades del perfil
    //y comprobar que la url del avatar es unica en la base datos
    return await this.profileRepository.save(profileEntity)
    // return 'This action adds a new profile';
  }

  findAll() {
    return `This action returns all profile`;
  }

  findOne(id: number) {
    return `This action returns a #${id} profile`;
  }

  
  remove(id: number) {
    return `This action removes a #${id} profile`;
  }
}
