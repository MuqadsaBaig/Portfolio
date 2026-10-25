import { AdminRole } from '@portfolio/shared';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('admins')
export class AdminEntity {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) email: string;
  @Column() passwordHash: string;
  @Column({ type: 'enum', enum: AdminRole, default: AdminRole.Admin }) role: AdminRole;
  @CreateDateColumn() createdAt: Date;
}
