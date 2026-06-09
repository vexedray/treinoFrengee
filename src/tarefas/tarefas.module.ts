import { Module } from '@nestjs/common';
import { TarefasController } from './controllers/tarefas.controller';
import { TarefasService } from './services/tarefas.service';
import { TarefaRepository } from './repositories/tarefa.repository';

@Module({
  controllers: [TarefasController],
  providers: [TarefasService, TarefaRepository],
  exports: [TarefasService, TarefaRepository],
})
export class TarefasModule {}
