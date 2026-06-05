import { Module } from '@nestjs/common';
import { TarefasController } from '../controllers/tarefas.controller';
import { TarefasService } from '../services/tarefas.service';

@Module({
  controllers: [TarefasController],
  providers: [TarefasService]
})
export class TarefasModule {}
