// Slide 16 — Định nghĩa Object Type với @ObjectType()
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Post } from './post.model';

@ObjectType()
export class Author {
  @Field(() => Int)
  id: number;

  @Field()
  name: string; // String!  (non-nullable)

  @Field()
  email: string;

  @Field({ nullable: true })
  bio?: string; // String   (nullable)

  @Field(() => [Post])
  posts: Post[]; // [Post!]!

  // ⚠️ Không có @Field() → hoàn toàn ẨN với client (thử query "password" sẽ lỗi)
  password: string;
}
