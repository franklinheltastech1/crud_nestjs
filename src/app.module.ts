import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsuarioModule } from './usuario/usuario.module';
import { ProyectoModule } from './proyecto/proyecto.module';
import { PrismaModule } from './prisma/prisma.module';
import { TareaModule } from './tarea/tarea.module';
import { UsuarioModule } from './usuario/usuario.module';
import { CursoModule } from './curso/curso.module';
import { TareaModule } from './tarea/tarea.module';
import { ProyectoModule } from './proyecto/proyecto.module';

@Module({
  imports: [PrismaModule, UsuarioModule, ProyectoModule, CursoModule, TareaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
