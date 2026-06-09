import {
  Injectable,
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { TarefaRepository } from '../repositories/tarefa.repository';
import { CreateTarefaDto } from '../dto/create-tarefa.dto';
import { UpdateTarefaDto } from '../dto/update-tarefa.dto';

@Injectable()
export class TarefasService {
  constructor(private readonly tarefaRepository: TarefaRepository) {}

  async create(data: CreateTarefaDto, clienteId: string) {
    if (!data.title) {
      throw new BadRequestException('Título é obrigatório');
    }
    return this.tarefaRepository.create(data, clienteId);
  }

  async findAll(clienteId: string) {
    return this.tarefaRepository.findAll(clienteId);
  }

  async findById(id: string, clienteId: string) {
    const tarefa = await this.tarefaRepository.findById(id);
    if (!tarefa) {
      throw new NotFoundException('Tarefa não encontrada');
    }
    if (tarefa.clienteId !== clienteId) {
      throw new ForbiddenException('Acesso negado');
    }
    return tarefa;
  }

  async findByClienteId(clienteId: string) {
    return this.tarefaRepository.findByClienteId(clienteId);
  }

  async update(id: string, data: UpdateTarefaDto, clienteId: string) {
    await this.findById(id, clienteId);
    return this.tarefaRepository.update(id, data);
  }

  async conclude(id: string, clienteId: string) {
    await this.findById(id, clienteId);
    return this.tarefaRepository.update(id, { completed: true });
  }

  async delete(id: string, clienteId: string) {
    await this.findById(id, clienteId);
    await this.tarefaRepository.delete(id);
    return { message: 'Tarefa removida com sucesso' };
  }

  async deleteByClienteId(clienteId: string) {
    return this.tarefaRepository.deleteByClienteId(clienteId);
  }
}

