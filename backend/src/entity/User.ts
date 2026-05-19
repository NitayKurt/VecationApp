import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { VacationRequest } from './VacationRequest';

export type UserRole = 'Requester' | 'Validator';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  name!: string;

  @Column()
  passwordHash!: string;

  @Column({ type: 'varchar' })
  role!: UserRole;

  @OneToMany(() => VacationRequest, (v) => v.user)
  requests!: VacationRequest[];
}
