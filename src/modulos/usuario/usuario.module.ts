import { Module } from '@nestjs/common';
import { UsuarioController } from './usuario.controller';
import { UsuarioService } from './usuario.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MS_CLIENTES } from '@apirestaurante/contracts';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { ProfileModule } from '../profile/profile.module';
import { SeedModule } from '../seed/seed.module';


@Module({
  controllers: [UsuarioController],
  providers: [UsuarioService],
  imports: [
      TypeOrmModule.forFeature([Usuario]), 
      ProfileModule,
      ClientsModule.register([
            {
              name: MS_CLIENTES.NAME,
              transport: Transport.TCP,
                options: {
                  host: MS_CLIENTES.HOST,
                  port: MS_CLIENTES.PORT
                },
            },
          ]),
  ],
  exports: [UsuarioService]
})
export class UsuarioModule {}
