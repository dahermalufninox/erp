import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Provincia } from './provincia.entity';
import { Cliente } from './cliente.entity';

@Entity('Localidades')
export class Localidad {
  @PrimaryGeneratedColumn({ name: 'LocalidadId' })
  localidadId: number;

  @Column({ name: 'ProvinciaId' })
  provinciaId: number;

  @Column({ name: 'Nombre', type: 'nvarchar', length: 120 })
  nombre: string;

  @ManyToOne(() => Provincia, (provincia) => provincia.localidades)
  @JoinColumn({ name: 'ProvinciaId' })
  provincia: Provincia;

  @OneToMany(() => Cliente, (cliente) => cliente.localidad)
  clientes: Cliente[];
}
