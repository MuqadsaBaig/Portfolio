import { ContentStatus } from '@portfolio/shared';
import { Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

export enum ContentKind {
  Profile = 'profile',
  Skill = 'skill',
  Experience = 'experience',
  Education = 'education',
  Article = 'article',
}

@Entity('content_blocks')
export class ContentBlockEntity {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ type: 'enum', enum: ContentKind }) kind: ContentKind;
  @Column() title: string;
  @Column({ unique: true }) slug: string;
  @Column({ type: 'jsonb', default: {} }) data: Record<string, unknown>;
  @Column({ type: 'enum', enum: ContentStatus, default: ContentStatus.Draft }) status: ContentStatus;
  @Column({ type: 'int', default: 0 }) order: number;
  @UpdateDateColumn() updatedAt: Date;
}
