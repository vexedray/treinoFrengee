import { Controller, Body, Post, Get, Param, Put, Patch, Delete,} from '@nestjs/common';

import { CreateTarefaDTO } from '../dto/create-tarefa-dto';
import { UpdateTarefaDTO } from '../dto/update-tarefa-dto';

import { TarefasService } from '../services/tarefas.service';

@Controller('tarefas')
export class TarefasController {

  constructor(private readonly tarefasService: TarefasService) {}

  @Post()
  async create(@Body() createTarefaDTO: CreateTarefaDTO) {
    return await this.tarefasService.create(createTarefaDTO);
  }

  @Get()
  async findAll() {
    return await this.tarefasService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return await this.tarefasService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateTarefaDTO: UpdateTarefaDTO,
  ) {
    return await this.tarefasService.update(id, updateTarefaDTO);
  }

  @Patch(':id/concluir')
  async conclude(@Param('id') id: string) {
    return await this.tarefasService.conclude(id);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.tarefasService.delete(id);
  }
}