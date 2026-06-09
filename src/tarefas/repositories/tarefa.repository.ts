import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateTarefaDto } from '../dto/create-tarefa.dto';
import { UpdateTarefaDto } from '../dto/update-tarefa.dto';

@Injectable()
export class TarefaRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateTarefaDto, clienteId: string) {
    return this.prisma.tarefa.create({ data: { ...data, clienteId } });
  }

  async findAll(clienteId: string) {
    return this.prisma.tarefa.findMany({
      where: { clienteId },
      orderBy: { createdAt: 'desc' },
      include: { cliente: true },
    });
  }

  async findById(id: string) {
    return this.prisma.tarefa.findUnique({
      where: { id },
      include: { cliente: true },
    });
  }

  async findByClienteId(clienteId: string) {
    return this.prisma.tarefa.findMany({
      where: { clienteId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(id: string, data: UpdateTarefaDto) {
    return this.prisma.tarefa.update({ where: { id }, data });
  }

  async delete(id: string) {
    return this.prisma.tarefa.delete({ where: { id } });
  }

  async deleteByClienteId(clienteId: string) {
    return this.prisma.tarefa.deleteMany({ where: { clienteId } });
  }
}
