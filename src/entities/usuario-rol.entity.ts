import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Usuario } from './usuario.entity';
import { Rol } from './rol.entity';

@Entity('UsuariosRoles')
export class UsuarioRol {
  @PrimaryGeneratedColumn({ name: 'UsuarioRolId' })
  usuarioRolId: number;

  @Column({ name: 'UsuarioId' })
  usuarioId: number;

  @Column({ name: 'RolId' })
  rolId: number;

  @CreateDateColumn({ name: 'FechaAsignacion', type: 'datetime' })
  fechaAsignacion: Date;

  @Column({ name: 'Activo', type: 'bit', default: true })
  activo: boolean;

  @ManyToOne(() => Usuario, (usuario) => usuario.usuarioRoles)
  @JoinColumn({ name: 'UsuarioId' })
  usuario: Usuario;

  @ManyToOne(() => Rol, (rol) => rol.usuarioRoles)
  @JoinColumn({ name: 'RolId' })
  rol: Rol;
}
