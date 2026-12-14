import { Controller, Inject } from '@nestjs/common';
import { ClientProxy, MessagePattern, Payload } from '@nestjs/microservices';
import {
  MS_USUARIOS,
  CreateUsuarioDto,
} from '@apirestaurante/contracts';
import { UsuarioService } from './usuario.service';
import { SeedService } from '../seed/seed.service';
import { recibirRpc, TraceMeta } from '../../observability/rpc-tracing';



@Controller()
export class UsuarioController {
  constructor(
    private readonly usuarioService: UsuarioService,
  ) {}

  // @MessagePattern({ cmd: MS_USUARIOS.PATTERNS.Seed.LOAD })
  // load() {
  //   console.log('ms-usuarios: load usuarios')
  //   return this.seedService.load();
  // }

  // @MessagePattern(USUARIOS_PATTERNS.FIND_ALL)
  // @MessagePattern({cmd: MS_USUARIOS.PATTERNS.Usuario.LISTAR}) //recibe
  // findAll() {
  //   console.log('ms-usuarios: list users');
  //   return this.usuarioService.findAll();
  // }


  // @MessagePattern({cmd: MS_USUARIOS.PATTERNS.Usuario.OBTENER}) //recibe
  // async getDetail(@Payload('username') username: string) {
  //   console.log('ms-usuarios: get user detail for username:', username);
  //   //  let cliente = await this.clientesClient.send({ cmd:'obtener_cliente'}, username)
  //   // console.log("cliente --> ", cliente )
  //   return this.usuarioService.detail(username);
  // }
  // @MessagePattern(USUARIOS_PATTERNS.CREATE)
  @MessagePattern(MS_USUARIOS.PATTERNS.Usuario.CREAR)
  create(
    @Payload('data') dto: CreateUsuarioDto,
    @Payload('meta') meta: TraceMeta,
  ) {
    const cmd = MS_USUARIOS.PATTERNS.Usuario.CREAR.cmd;
    return recibirRpc(cmd, meta, (span) => {
      const { traceId } = span.spanContext();
      console.log(`[ms-usuarios] recibido ${cmd} | traceId=${traceId}`);
      return this.usuarioService.create(dto)
    }
  );
  }
  // @MessagePattern({cmd: MS_USUARIOS.PATTERNS.Usuario.CREAR})
  // create(@Payload() dto: CreateUsuarioDto) {
  //   console.log('ms-usuarios:Received create user request:', dto);
  //   return this.usuarioService.create(dto);
  // }
}