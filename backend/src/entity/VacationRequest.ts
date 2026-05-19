import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './User';

export type VacationStatus = 'Pending' | 'Approved' | 'Rejected';

@Entity()
export class VacationRequest {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (u) => u.requests, { eager: true })
  user!: User;

  @Column({ type: 'date' })
  start_date!: string;

  @Column({ type: 'date' })
  end_date!: string;

  @Column({ type: 'text', nullable: true })
  reason?: string;

  @Column({ type: 'varchar', default: 'Pending' })
  status!: VacationStatus;

  @Column({ type: 'text', nullable: true })
  comments?: string;

  @CreateDateColumn()
  created_at!: Date;
}
