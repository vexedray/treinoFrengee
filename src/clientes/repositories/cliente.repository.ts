import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { UpdateClienteDto } from '../dto/update-cliente.dto';

@Injectable()
export class ClienteRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createWithSenha(data: { nome: string; email: string; senha: string }) {
    return this.prisma.cliente.create({
      data,
      omit: { senha: true },
    });
  }

  async findAll() {
    return this.prisma.cliente.findMany({
      orderBy: { createdAt: 'desc' },
      omit: { senha: true },
    });
  }

  async findById(id: string) {
    return this.prisma.cliente.findUnique({
      where: { id },
      omit: { senha: true },
      include: { tarefas: true },
    });
  }

  async findByEmail(email: string) {
    return this.prisma.cliente.findUnique({
      where: { email },
      omit: { senha: true },
    });
  }

  async findByEmailWithPassword(email: string) {
    return this.prisma.cliente.findUnique({ where: { email } });
  }

  async update(id: string, data: UpdateClienteDto) {
    return this.prisma.cliente.update({
      where: { id },
      data,
      omit: { senha: true },
    });
  }

  async delete(id: string) {
    return this.prisma.cliente.delete({ where: { id } });
  }
}
