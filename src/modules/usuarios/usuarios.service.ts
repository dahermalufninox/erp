import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../../entities/usuario.entity';
import { UsuarioRol } from '../../entities/usuario-rol.entity';
import { Rol } from '../../entities/rol.entity';
import { CreateUsuarioDto, UpdateUsuarioDto } from './dto/usuario.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
    @InjectRepository(UsuarioRol)
    private usuarioRolRepository: Repository<UsuarioRol>,
    @InjectRepository(Rol)
    private rolRepository: Repository<Rol>,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto): Promise<Usuario> {
    // Verificar si el email ya existe
    const existingUser = await this.usuarioRepository.findOne({
      where: { email: createUsuarioDto.email },
    });

    if (existingUser) {
      throw new ConflictException('El email ya está registrado');
    }

    // Hash de la contraseña
    const hashedPassword = await bcrypt.hash(createUsuarioDto.password, 10);

    const usuario = this.usuarioRepository.create({
      ...createUsuarioDto,
      password: hashedPassword,
    });

    return await this.usuarioRepository.save(usuario);
  }

  async findAll(): Promise<Usuario[]> {
    return await this.usuarioRepository.find({
      relations: ['usuarioRoles', 'usuarioRoles.rol'],
      select: ['usuarioId', 'nombre', 'apellido', 'email', 'activo'],
    });
  }

  async findOne(id: number): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOne({
      where: { usuarioId: id },
      relations: ['usuarioRoles', 'usuarioRoles.rol'],
      select: ['usuarioId', 'nombre', 'apellido', 'email', 'activo'],
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    return usuario;
  }

  async update(
    id: number,
    updateUsuarioDto: UpdateUsuarioDto,
  ): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOne({
      where: { usuarioId: id },
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    // Si se actualiza el email, verificar que no exista
    if (updateUsuarioDto.email && updateUsuarioDto.email !== usuario.email) {
      const existingUser = await this.usuarioRepository.findOne({
        where: { email: updateUsuarioDto.email },
      });

      if (existingUser) {
        throw new ConflictException('El email ya está registrado');
      }
    }

    // Si se actualiza la contraseña, hashearla
    if (updateUsuarioDto.password) {
      updateUsuarioDto.password = await bcrypt.hash(
        updateUsuarioDto.password,
        10,
      );
    }

    Object.assign(usuario, updateUsuarioDto);
    const updatedUsuario = await this.usuarioRepository.save(usuario);

    // Retornar sin la contraseña
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...result } = updatedUsuario;
    return result as Usuario;
  }

  async remove(id: number): Promise<void> {
    const usuario = await this.usuarioRepository.findOne({
      where: { usuarioId: id },
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    await this.usuarioRepository.remove(usuario);
  }

  async assignRole(usuarioId: number, rolId: number): Promise<UsuarioRol> {
    // Verificar que el usuario exista
    const usuario = await this.usuarioRepository.findOne({
      where: { usuarioId },
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${usuarioId} no encontrado`);
    }

    // Verificar que el rol exista
    const rol = await this.rolRepository.findOne({
      where: { rolId },
    });

    if (!rol) {
      throw new NotFoundException(`Rol con ID ${rolId} no encontrado`);
    }

    // Verificar si ya tiene asignado este rol
    const existingAssignment = await this.usuarioRolRepository.findOne({
      where: { usuarioId, rolId },
    });

    if (existingAssignment) {
      throw new ConflictException('El usuario ya tiene este rol asignado');
    }

    // Crear la asignación
    const usuarioRol = this.usuarioRolRepository.create({
      usuarioId,
      rolId,
      activo: true,
    });

    return await this.usuarioRolRepository.save(usuarioRol);
  }

  async removeRole(usuarioId: number, rolId: number): Promise<void> {
    const usuarioRol = await this.usuarioRolRepository.findOne({
      where: { usuarioId, rolId },
    });

    if (!usuarioRol) {
      throw new NotFoundException(
        `El usuario no tiene asignado el rol con ID ${rolId}`,
      );
    }

    await this.usuarioRolRepository.remove(usuarioRol);
  }
}
