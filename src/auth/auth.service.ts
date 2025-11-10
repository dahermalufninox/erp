import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Usuario } from '../entities/usuario.entity';
import { LoginDto, RegisterDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usuarioRepository.findOne({
      where: { email, activo: true },
    });

    if (user && (await bcrypt.compare(password, user.password))) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password: _, ...result } = user;
      return result;
    }
    return null;
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = {
      email: user.email,
      sub: user.usuarioId,
      nombre: user.nombre,
      apellido: user.apellido,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        usuarioId: user.usuarioId,
        nombre: user.nombre,
        apellido: user.apellido,
        email: user.email,
      },
    };
  }

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usuarioRepository.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new UnauthorizedException('El email ya está registrado');
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(registerDto.password, saltRounds);

    const user = this.usuarioRepository.create({
      ...registerDto,
      password: hashedPassword,
    });

    const savedUser = await this.usuarioRepository.save(user);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...userWithoutPassword } = savedUser;

    const payload = {
      email: userWithoutPassword.email,
      sub: userWithoutPassword.usuarioId,
      nombre: userWithoutPassword.nombre,
      apellido: userWithoutPassword.apellido,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        usuarioId: userWithoutPassword.usuarioId,
        nombre: userWithoutPassword.nombre,
        apellido: userWithoutPassword.apellido,
        email: userWithoutPassword.email,
      },
    };
  }
}
