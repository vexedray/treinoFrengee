import { Module } from '@nestjs/common';
import { ClientesController } from './controllers/clientes.controller';
import { ClientesService } from './services/clientes.service';
import { ClienteRepository } from './repositories/cliente.repository';
import { TarefasModule } from '../tarefas/tarefas.module';

@Module({
  imports: [TarefasModule],
  controllers: [ClientesController],
  providers: [ClientesService, ClienteRepository],
  exports: [ClienteRepository],
})
export class ClientesModule {}
