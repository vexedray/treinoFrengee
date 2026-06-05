import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { CreateTarefaDTO } from 'src/dto/create-tarefa-dto';
import { UpdateTarefaDTO } from 'src/dto/update-tarefa-dto';
import { prisma } from '../lib/prisma';

@Injectable()
export class TarefasService {

  async create(data: CreateTarefaDTO) {

    if (!data.title) {
      throw new BadRequestException('Título é obrigatório');
    }

    const tarefa = await prisma.tarefa.create({
      data: {
        title: data.title,
        description: data.description,
      },
    });

    return tarefa;
  }

  async findAll() {
    return await prisma.tarefa.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findById(id: string) {

    const tarefa = await prisma.tarefa.findUnique({
      where: { id },
    });

    if (!tarefa) {
      throw new NotFoundException('Tarefa não encontrada');
    }

    return tarefa;
  }

  async update(id: string, data: UpdateTarefaDTO) {

    await this.findById(id);

    return await prisma.tarefa.update({
      where: { id },
      data,
    });
  }

  async conclude(id: string) {

    await this.findById(id);

    return await prisma.tarefa.update({
      where: { id },
      data: {
        completed: true,
      },
    });
  }

  async delete(id: string) {

    await this.findById(id);

    await prisma.tarefa.delete({
      where: { id },
    });

    return {
      message: 'Tarefa removida com sucesso',
    };
  }
}