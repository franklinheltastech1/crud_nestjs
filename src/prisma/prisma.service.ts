import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import configService from '../config/config.service';
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
   constructor(CconfigService: configService){
       super({
           datasources: {
               db: {
                   url: configService.get('DATABASE_URL')
               }
           }
       })
       
   }
    async onModuleInit() {
        await this.$connect();
    }
}
