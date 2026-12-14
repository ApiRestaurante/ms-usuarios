"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const contracts_1 = require("@apirestaurante/contracts");
const typeorm_1 = require("@nestjs/typeorm");
const usuario_module_1 = require("./modulos/usuario/usuario.module");
const profile_module_1 = require("./modulos/profile/profile.module");
const seed_module_1 = require("./modulos/seed/seed.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            //Registrar la coneción a la BD
            typeorm_1.TypeOrmModule.forRoot({
                type: contracts_1.MS_USUARIOS.BD.type,
                host: contracts_1.MS_USUARIOS.BD.host,
                port: contracts_1.MS_USUARIOS.BD.port,
                username: contracts_1.MS_USUARIOS.BD.username,
                password: contracts_1.MS_USUARIOS.BD.password,
                database: contracts_1.MS_USUARIOS.BD.database,
                autoLoadEntities: contracts_1.MS_USUARIOS.BD.autoLoadEntities,
                synchronize: contracts_1.MS_USUARIOS.BD.synchronize,
            }),
            //Modulos internos de este MS
            usuario_module_1.UsuarioModule,
            profile_module_1.ProfileModule,
            seed_module_1.SeedModule,
            //RolModule
            //Se registra la conexión con el MS_CLIENTES y otros MS externos
            // ClientsModule.register([
            //     {
            //       name: MS_CLIENTES.NAME,
            //       transport: Transport.TCP,
            //         options: {
            //           host: MS_CLIENTES.HOST,
            //           port: MS_CLIENTES.PORT
            //         },
            //     },
            //   ]),
        ],
        controllers: [],
        providers: [],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map