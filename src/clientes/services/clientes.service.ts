import {
  Injectable,
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { ClienteRepository } from '../repositories/cliente.repository';
import { TarefaRepository } from '../../tarefas/repositories/tarefa.repository';
import { CreateClienteDto } from '../dto/create-cliente.dto';
import { UpdateClienteDto } from '../dto/update-cliente.dto';

@Injectable()
export class ClientesService {
  constructor(
    private readonly clienteRepository: ClienteRepository,
    private readonly tarefaRepository: TarefaRepository,
  ) {}

  async create(data: CreateClienteDto) {
    const existing = await this.clienteRepository.findByEmail(data.email);
    if (existing) {
      throw new ConflictException('E-mail já cadastrado');
    }
    const senhaHash = await bcrypt.hash(data.senha, 10);
    return this.clienteRepository.createWithSenha({
      nome: data.nome,
      email: data.email,
      senha: senhaHash,
    });
  }

  async findAll() {
    return this.clienteRepository.findAll();
  }

  async findById(id: string) {
    const cliente = await this.clienteRepository.findById(id);
    if (!cliente) {
      throw new NotFoundException('Cliente não encontrado');
    }
    return cliente;
  }

  async update(id: string, data: UpdateClienteDto) {
    await this.findById(id);

    if (data.email) {
      const existing = await this.clienteRepository.findByEmail(data.email);
      if (existing && existing.id !== id) {
        throw new ConflictException('E-mail já cadastrado');
      }
    }

    return this.clienteRepository.update(id, data);
  }

  async delete(id: string) {
    await this.findById(id);
    await this.clienteRepository.delete(id);
    return { message: 'Cliente removido com sucesso' };
  }

  async deleteAllTarefas(clienteId: string) {
    await this.findById(clienteId);
    const result = await this.tarefaRepository.deleteByClienteId(clienteId);
    return {
      message: `${result.count} tarefa(s) removida(s) com sucesso`,
    };
  }
}
