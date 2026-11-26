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
exports.UsuarioController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const contracts_1 = require("@apirestaurante/contracts");
const usuario_service_1 = require("./usuario.service");
let UsuarioController = class UsuarioController {
    usuarioService;
    constructor(usuarioService) {
        this.usuarioService = usuarioService;
    }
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
    create(dto) {
        console.log('ms-usuarios:Received create user request:', dto);
        return this.usuarioService.create(dto);
    }
};
exports.UsuarioController = UsuarioController;
__decorate([
    (0, microservices_1.MessagePattern)({ cmd: contracts_1.MS_USUARIOS.PATTERNS.Usuario.CREAR }),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [contracts_1.CreateUsuarioDto]),
    __metadata("design:returntype", void 0)
], UsuarioController.prototype, "create", null);
exports.UsuarioController = UsuarioController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [usuario_service_1.UsuarioService])
], UsuarioController);
//# sourceMappingURL=usuario.controller.js.map