import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { ClienteRepository } from '../clientes/repositories/cliente.repository';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly clienteRepository: ClienteRepository,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.clienteRepository.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('E-mail já cadastrado');
    }

    const senhaHash = await bcrypt.hash(dto.senha, 10);
    const cliente = await this.clienteRepository.createWithSenha({
      nome: dto.nome,
      email: dto.email,
      senha: senhaHash,
    });

    const access_token = this.jwtService.sign({
      sub: cliente.id,
      email: cliente.email,
    });

    return { access_token };
  }

  async login(dto: LoginDto) {
    const cliente = await this.clienteRepository.findByEmailWithPassword(
      dto.email,
    );
    if (!cliente) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const senhaValida = await bcrypt.compare(dto.senha, cliente.senha);
    if (!senhaValida) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const access_token = this.jwtService.sign({
      sub: cliente.id,
      email: cliente.email,
    });

    return { access_token };
  }
}
