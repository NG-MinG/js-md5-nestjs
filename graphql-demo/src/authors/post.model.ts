// Slide 16 — Post model
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Author } from './author.model';

@ObjectType()
export class Post {
  @Field(() => Int)
  id: number;

  @Field()
  title: string;

  @Field({ nullable: true })
  content?: string;

  @Field(() => Author)
  author: Author;

  // Khoá ngoại nội bộ, không expose ra schema
  authorId: number;
}
