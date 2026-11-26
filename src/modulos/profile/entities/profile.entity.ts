
import {
  Entity, PrimaryGeneratedColumn, Column,
  OneToOne, JoinColumn,
  CreateDateColumn, UpdateDateColumn
} from 'typeorm';
import { Usuario } from '../../usuario/entities/usuario.entity';

@Entity('profile')
export class Profile {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column({ length: 20, nullable: true })
  telefono?: string;

  @Column({ type: 'date', nullable: true })
  birthDate?: string | null;

  @Column({ nullable: true })
  avatarUrl?: string;

  @Column({ type: 'text', nullable: true })
  bio?: string | null;

  @OneToOne(() => Usuario, usuario => usuario.profile)
  usuario?: Usuario;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}