import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity()
export class Dish {
  @PrimaryColumn()
  dishId!: string;

  @Column()
  dishName!: string;

  @Column()
  imageUrl!: string;

  @Column({ default: true })
  isPublished!: boolean;
}
