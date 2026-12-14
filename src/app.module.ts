import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import {
  MS_CLIENTES, MS_USUARIOS
} from '@apirestaurante/contracts';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioModule } from './modulos/usuario/usuario.module';
import { ProfileModule } from './modulos/profile/profile.module';
import { SeedModule } from './modulos/seed/seed.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    //Registrar la coneción a la BD
    TypeOrmModule.forRoot({
      type: MS_USUARIOS.BD.type,
      host: MS_USUARIOS.BD.host,
      port: MS_USUARIOS.BD.port,
      username: MS_USUARIOS.BD.username,
      password: MS_USUARIOS.BD.password,
      database: MS_USUARIOS.BD.database,
      autoLoadEntities: MS_USUARIOS.BD.autoLoadEntities,
      synchronize: MS_USUARIOS.BD.synchronize,
    }),
    //Modulos internos de este MS
    UsuarioModule,
    ProfileModule,
    SeedModule,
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
export class AppModule {}