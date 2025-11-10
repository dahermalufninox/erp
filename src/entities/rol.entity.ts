import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { UsuarioRol } from './usuario-rol.entity';

@Entity('Roles')
export class Rol {
  @PrimaryGeneratedColumn({ name: 'RolId' })
  rolId: number;

  @Column({ name: 'Nombre', type: 'nvarchar', length: 100, nullable: true })
  nombre: string;

  @Column({
    name: 'Descripcion',
    type: 'nvarchar',
    length: 255,
    nullable: true,
  })
  descripcion: string;

  @OneToMany(() => UsuarioRol, (usuarioRol) => usuarioRol.rol)
  usuarioRoles: UsuarioRol[];
}
