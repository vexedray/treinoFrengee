import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { PrismaModule } from '../prisma/modules/prisma.module';
import { AppService } from './app.service';
import { TarefasModule } from './modules/tarefas.module';

@Module({
  imports: [PrismaModule, TarefasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
