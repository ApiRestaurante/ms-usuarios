"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioService = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const contracts_1 = require("@apirestaurante/contracts");
const typeorm_1 = require("typeorm");
const usuario_entity_1 = require("./entities/usuario.entity");
const typeorm_2 = require("@nestjs/typeorm");
const profile_service_1 = require("../profile/profile.service");
const rxjs_1 = require("rxjs");
let UsuarioService = class UsuarioService {
    usuarioRepository;
    profileService;
    dataSource;
    clientesClient;
    constructor(usuarioRepository, profileService, dataSource, clientesClient) {
        this.usuarioRepository = usuarioRepository;
        this.profileService = profileService;
        this.dataSource = dataSource;
        this.clientesClient = clientesClient;
    }
    async create(createUsuarioDto) {
        const { profile, cliente, ...usuario } = createUsuarioDto;
        //---- Iniciaos transaccion
        return this.dataSource.transaction(async (manager) => {
            // 2. Insertar el usuario con la referencia al perfil.
            // const repository = manager.getRepository(Usuario);
            const usuarioEntity = this.usuarioRepository.create(usuario);
            if (profile) {
                const profileDB = await this.profileService.create(profile);
                usuarioEntity.profile = profileDB;
                const usuarioBD = await this.usuarioRepository.save(usuarioEntity);
                profileDB.usuario = usuarioBD;
            }
            //obtener el cliente del MS_CLIENTES
            const nif = usuario.nif;
            console.log("ms-usuarios", cliente);
            const clienteDB = await (0, rxjs_1.firstValueFrom)(this.clientesClient.send({ cmd: contracts_1.MS_CLIENTES.PATTERNS.Cliente.CREAR }, cliente));
            return {
                msg: "usuario creado  ",
                status: 400,
                data: { usuario, profile, clienteDB }
            };
        });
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
    async checkCascade() {
        //extrayendo en mtdata todo el esquema de la Entidad/Tabla Usuario
        const metadata = this.dataSource.getMetadata(usuario_entity_1.Usuario);
        //console.log (metadata);
        const relacion = metadata.relations.find((relacion) => relacion.propertyName == "profile");
        console.log(relacion);
        const chcascade = relacion?.isCascadeInsert || relacion?.isCascadeUpdate;
        return {
            entidad: metadata.name,
            propiedad: relacion?.propertyName,
            tipoRelacion: relacion?.relationType,
            cascade: chcascade
        };
    }
};
exports.UsuarioService = UsuarioService;
exports.UsuarioService = UsuarioService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(usuario_entity_1.Usuario)),
    __param(3, (0, common_1.Inject)(contracts_1.MS_CLIENTES.NAME)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        profile_service_1.ProfileService,
        typeorm_1.DataSource,
        microservices_1.ClientProxy])
], UsuarioService);
//# sourceMappingURL=usuario.service.js.map