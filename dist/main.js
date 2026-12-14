"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//telemetría
require("./telemetry-bootstrap"); // primera línea de src/main.ts
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const app_module_1 = require("./app.module");
const contracts_1 = require("@apirestaurante/contracts");
async function bootstrap() {
    const app = await core_1.NestFactory.createMicroservice(app_module_1.AppModule, {
        transport: microservices_1.Transport.TCP,
        options: {
            host: contracts_1.MS_USUARIOS.HOST,
            port: contracts_1.MS_USUARIOS.PORT
        }
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true
    }));
    const logger = new common_1.Logger(`Main:  ${contracts_1.MS_USUARIOS.NAME} `);
    await app.listen();
    logger.log(`${contracts_1.MS_USUARIOS.NAME} is running on port ${contracts_1.MS_USUARIOS.PORT}`);
}
void bootstrap();
//# sourceMappingURL=main.js.map