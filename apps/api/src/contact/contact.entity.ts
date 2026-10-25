import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('contact_messages')
export class ContactMessageEntity {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column() email: string;
  @Column({ type: 'varchar', nullable: true }) company?: string;
  @Column({ type: 'text' }) message: string;
  @Column({ default: false }) reviewed: boolean;
  @CreateDateColumn() createdAt: Date;
}
