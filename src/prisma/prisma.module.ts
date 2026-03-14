import { Global,Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}


// import { Global, Module } from '@nestjs/common'; // Importa decoradores para globalización y definición de módulos
// import { PrismaService } from './prisma.service'; // Importa el servicio de Prisma que creamos

// @Global() // Hace que este módulo esté disponible en toda la aplicación sin necesidad de re-importarlo
// @Module({ // Decorador que define los componentes de este módulo
//   providers: [PrismaService], // Declara el servicio de Prisma para que Nest pueda instanciarlo
//   exports: [PrismaService], // Exporta el servicio para que otros módulos puedan usar la conexión a la DB
// })
// export class PrismaModule {} // Clase que representa el módulo de base de datos
