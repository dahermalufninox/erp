import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import databaseConfig from './config/database.config';
import jwtConfig from './config/jwt.config';
import { AuthModule } from './auth/auth.module';
import { ProvinciasModule } from './modules/provincias/provincias.module';
import { LocalidadesModule } from './modules/localidades/localidades.module';
import { ClientesModule } from './modules/clientes/clientes.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { RolesModule } from './modules/roles/roles.module';
import * as entities from './entities';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, jwtConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const database =
          configService.get<string>('database.database') || 'erp_practica';
        const username = configService.get<string>('database.username');
        const password = configService.get<string>('database.password');

        return {
          type: 'mssql',
          host: 'localhost',
          database: database,
          username: username,
          password: password,
          entities: Object.values(entities),
          synchronize: false,
          logging: true,
          options: {
            encrypt: false,
            trustServerCertificate: true,
            enableArithAbort: true,
            instanceName: 'SQLEXPRESS',
          },
        };
      },
      inject: [ConfigService],
    }),
    AuthModule,
    ProvinciasModule,
    LocalidadesModule,
    ClientesModule,
    UsuariosModule,
    RolesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
