import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Provincia } from './provincia.entity';
import { Localidad } from './localidad.entity';

@Entity('Clientes')
export class Cliente {
  @PrimaryGeneratedColumn({ name: 'ClienteId' })
  clienteId: number;

  @Column({ name: 'Nombre', type: 'nvarchar', length: 120 })
  nombre: string;

  @Column({ name: 'Email', type: 'nvarchar', length: 320, nullable: true })
  email: string;

  @CreateDateColumn({
    name: 'FechaAlta',
    type: 'datetime2',
    default: () => 'SYSUTCDATETIME()',
  })
  fechaAlta: Date;

  @Column({ name: 'ProvinciaId', nullable: true })
  provinciaId: number;

  @Column({ name: 'LocalidadId', nullable: true })
  localidadId: number;

  @ManyToOne(() => Provincia, (provincia) => provincia.clientes)
  @JoinColumn({ name: 'ProvinciaId' })
  provincia: Provincia;

  @ManyToOne(() => Localidad, (localidad) => localidad.clientes)
  @JoinColumn({ name: 'LocalidadId' })
  localidad: Localidad;
}
