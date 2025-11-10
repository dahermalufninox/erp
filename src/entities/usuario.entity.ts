import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { UsuarioRol } from './usuario-rol.entity';

@Entity('Usuarios')
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'UsuarioId' })
  usuarioId: number;

  @Column({ name: 'Nombre', type: 'nvarchar', length: 100, nullable: true })
  nombre: string;

  @Column({ name: 'Apellido', type: 'nvarchar', length: 100, nullable: true })
  apellido: string;

  @Column({ name: 'Email', type: 'nvarchar', length: 255, nullable: true })
  email: string;

  @Column({ name: 'Password', type: 'nvarchar', length: 255 })
  password: string;

  @Column({ name: 'Activo', type: 'bit', default: true })
  activo: boolean;

  @OneToMany(() => UsuarioRol, (usuarioRol) => usuarioRol.usuario)
  usuarioRoles: UsuarioRol[];
}
