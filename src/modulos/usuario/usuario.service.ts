import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import type { CreateClienteDto, ICliente, IUsuario } from '@apirestaurante/contracts';
import { ClientProxy, RpcException } from '@nestjs/microservices';

import {
  MS_CLIENTES,
  CreateUsuarioDto
} from '@apirestaurante/contracts';
import { DataSource, Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ProfileService } from '../profile/profile.service';
import { firstValueFrom } from 'rxjs';
import { enviarRpc } from '../../observability/rpc-tracing';
@Injectable()
export class UsuarioService {
  constructor(
       @InjectRepository(Usuario)
        private readonly usuarioRepository: Repository<Usuario>,
        private readonly profileService: ProfileService,
        private dataSource: DataSource,
        @Inject(MS_CLIENTES.NAME)
        private readonly clientesClient: ClientProxy,
  ) {}
  
  async create(createUsuarioDto: CreateUsuarioDto):Promise<any> {
    // const { profile, cliente, ...usuario } =  createUsuarioDto
        const { profile, cliente, ...usuario } =  createUsuarioDto


    //---- Iniciaos transaccion
    // return this.dataSource.transaction(async manager => {
      // 2. Insertar el usuario con la referencia al perfil.
      // const repository = manager.getRepository(Usuario);
      const usuarioEntity = this.usuarioRepository.create(usuario)
      if (profile){
        const profileDB =  await this.profileService.create(profile)
        usuarioEntity.profile = profileDB
        const usuarioBD = await this.usuarioRepository.save(usuarioEntity)
        profileDB.usuario = usuarioBD
      }
       //obtener el cliente del MS_CLIENTES
      const nif = usuario.nif;
      if (!nif) {
        throw new RpcException('El NIF es obligatorio');
      }
      
      if (!cliente) {
        throw new RpcException('El NIF es obligatorio');
      }
      const cmd = MS_CLIENTES.PATTERNS.Cliente.CREAR.cmd;
      const clienteDB = await enviarRpc<CreateClienteDto, unknown>(
                                this.clientesClient,
                                cmd,
                                cliente,
      );

      // const clienteDB = await firstValueFrom (
      //   this.clientesClient.send({ cmd:MS_CLIENTES.PATTERNS.Cliente.CREAR},  cliente ) 
      // )
      return {
          msg: "seed. usuario creado  ",
          status: 400,
          data: { usuario, profile, clienteDB }
        }
      // }) 
  }

    
    
   
    // try{
    //     this.clientesClient.send({ cmd:MS_CLIENTES.Cliente.PATTERNS.OBTENER}, { nif })
    //     .subscribe(
    //         cliente =>  usuario ? usuario.nif = cliente.nif : undefined 
    //       )
    // }catch (error) {
    //     console.error('❌ [MS-CLIENTES] Error creando usuario:', error);
    //     throw new BadRequestException(
    //         `No se pudo crear el usuario: ${error}`
    //     );
    // }

    

    
    //**** no se debe de hacer por RESPONSIBILIDADES *** /
    // const profileDB = this.profileRepository.create(profile)
    // await this.profileRepository.save(profileDB)

  // findAll():  {
  //   // return 'Listado de usuarios de la BD del ms-usuarios';
  // }

  // async detail(username: string): Promise<IUsuario | undefined>{

  //   //firstValueFrom() convierte un Observable en una promesa que se resuelve con el primer valor que recibe. 
  //   //Así puedes usar await para guardar la respuesta de ms-clientes en la variable cliente.
    
  //   let usuario = this.usuarios.find(usuario => usuario.username === username);
  //   let cliente;
  //   try{

  //       this.clientesClient.send({ cmd:MS_CLIENTES.PATTERNS.OBTENER}, { username })
  //         .subscribe(
  //            cliente =>  usuario ? usuario.cliente = cliente : undefined 
  //         )
  //   }catch (error) {
  //       console.error('❌ [MS-CLIENTES] Error creando usuario:', error);
  //       throw new BadRequestException(
  //           `No se pudo crear el usuario: ${error}`
  //       );
  //   }
  //   return usuario
  // }

  // create(dto: CreateUsuarioDto): IUsuario {
  //   const usuario: IUsuario = {
  //     username: dto.username,
  //     email: dto.email,
  //     password: dto.password,
  //   };

  //   this.usuarios.push(usuario);

  //   return usuario;
  // }

   async checkCascade(){ //Entidad - relacion - tipo (i/d/u)
      //extrayendo en mtdata todo el esquema de la Entidad/Tabla Usuario
      const metadata = this.dataSource.getMetadata(Usuario);
      //console.log (metadata);
      const relacion = metadata.relations.find(
        (relacion) => relacion.propertyName == "profile"
      );
      console.log(relacion)
      const chcascade = relacion?.isCascadeInsert || relacion?.isCascadeUpdate;
      return {
        entidad: metadata.name,
        propiedad: relacion?.propertyName,
        tipoRelacion: relacion?.relationType,
        cascade: chcascade
      }
    }

    
    async deleteAllUsarios(){
        console.log('borrar usuarios')
        const query = this.usuarioRepository.createQueryBuilder('usuario');
        try {
            return await query
                .delete()
                .where({})
                .execute()
        }catch(error){

        }
    }

    
}