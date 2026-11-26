
// import { Profile } from 'src/modules/profile/entities/profile.entity';
import {
  Entity, PrimaryGeneratedColumn, Column,
  OneToOne, CreateDateColumn, UpdateDateColumn,
  JoinColumn
} from 'typeorm';
import { Profile } from '../../profile/entities/profile.entity';
import { IsString } from 'class-validator';
// import { Profile } from './profile.entity';

@Entity('usuario')
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column({ length: 9 })
  nif?: string;

  @Column({ length: 50, unique: true })
  username?: string;

  @Column({ length: 20, unique: true })
  email?: string;

  @Column({ select: false })
  password?: string;

  @Column({ default: true })
  isActive?: boolean;

  @OneToOne(() => Profile, profile => profile.usuario)
  @JoinColumn({ name: 'profile' })
  profile?: Profile;
    
  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}
