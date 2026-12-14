import { Injectable } from '@nestjs/common';
import * as seedUsusarios from './data/data.json';
import { UsuarioService } from '../usuario/usuario.service';
import { IUsuario } from '@apirestaurante/contracts';

@Injectable()
export class SeedService {
  
  constructor(
    private readonly usuarioService: UsuarioService
  ){}

  async load() {
    console.log('Cargando datos de prueba...');
    console.log(seedUsusarios)
    await this.usuarioService.deleteAllUsarios()
    await this.insertNewUusarios();
    return { 
        message: 'Data loaded successfully',
        data: seedUsusarios
    };
  }

  private async insertNewUusarios(){
      //array para guardar las promesas de inserccion
      const insertPromisesUsuarios: any[] = [];
      //recorrer el array seedClientes para su inserccion uno a uno en la BD
       seedUsusarios.Usuarios.forEach( (usuario: IUsuario) => {
       console.log(usuario.nif)
    //     //se manda de forma ipsoFacto(1s) las 20 insercciones a la BD
       insertPromisesUsuarios.push(this.usuarioService.create(usuario));
    //     console.log(usuario.username);
       })
      const results = await Promise.all(insertPromisesUsuarios)
      return true
    }

}
