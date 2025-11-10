import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Localidad } from './localidad.entity';
import { Cliente } from './cliente.entity';

@Entity('Provincias')
export class Provincia {
  @PrimaryGeneratedColumn({ name: 'ProvinciaId' })
  provinciaId: number;

  @Column({ name: 'Nombre', type: 'nvarchar', length: 120 })
  nombre: string;

  @OneToMany(() => Localidad, (localidad) => localidad.provincia)
  localidades: Localidad[];

  @OneToMany(() => Cliente, (cliente) => cliente.provincia)
  clientes: Cliente[];
}
