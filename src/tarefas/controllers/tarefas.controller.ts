import {
  Controller,
  Body,
  Post,
  Get,
  Param,
  Put,
  Patch,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';
import { TarefasService } from '../services/tarefas.service';
import { CreateTarefaDto } from '../dto/create-tarefa.dto';
import { UpdateTarefaDto } from '../dto/update-tarefa.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('tarefas')
export class TarefasController {
  constructor(private readonly tarefasService: TarefasService) {}

  @Post()
  async create(@Body() createTarefaDto: CreateTarefaDto, @Req() req: Request) {
    const clienteId = (req.user as any).id as string;
    return this.tarefasService.create(createTarefaDto, clienteId);
  }

  @Get()
  async findAll(@Req() req: Request) {
    const clienteId = (req.user as any).id as string;
    return this.tarefasService.findAll(clienteId);
  }

  @Get('cliente/:clienteId')
  async findByClienteId(@Param('clienteId') clienteId: string) {
    return this.tarefasService.findByClienteId(clienteId);
  }

  @Get(':id')
  async findById(@Param('id') id: string, @Req() req: Request) {
    const clienteId = (req.user as any).id as string;
    return this.tarefasService.findById(id, clienteId);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateTarefaDto: UpdateTarefaDto,
    @Req() req: Request,
  ) {
    const clienteId = (req.user as any).id as string;
    return this.tarefasService.update(id, updateTarefaDto, clienteId);
  }

  @Patch(':id/concluir')
  async conclude(@Param('id') id: string, @Req() req: Request) {
    const clienteId = (req.user as any).id as string;
    return this.tarefasService.conclude(id, clienteId);
  }

  @Delete(':id')
  async delete(@Param('id') id: string, @Req() req: Request) {
    const clienteId = (req.user as any).id as string;
    return this.tarefasService.delete(id, clienteId);
  }
}

