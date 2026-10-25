import { ContentStatus, ProjectCategory } from '@portfolio/shared';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('projects')
export class ProjectEntity {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) slug: string;
  @Column() title: string;
  @Column() eyebrow: string;
  @Column({ type: 'text' }) summary: string;
  @Column({ type: 'text' }) problem: string;
  @Column({ type: 'jsonb', default: [] }) contribution: string[];
  @Column({ type: 'jsonb', default: [] }) technologies: string[];
  @Column({ type: 'varchar' }) category: ProjectCategory;
  @Column({ type: 'enum', enum: ContentStatus, default: ContentStatus.Draft }) status: ContentStatus;
  @Column({ type: 'int', default: 0 }) order: number;
  @Column({ default: '#b9f34a' }) accent: string;
  @Column({ type: 'jsonb', default: [] }) architecture: string[];
  @Column({ type: 'varchar', nullable: true }) imageUrl: string | null;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
