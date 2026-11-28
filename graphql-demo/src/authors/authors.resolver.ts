// Slide 17 — Resolver: "Controller" của GraphQL
// Slide 18 — Mutation với Input Type
// Slide 19 — N+1 Query (qua @ResolveField posts)
import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { Author } from './author.model';
import { Post } from './post.model';
import { AuthorsService } from './authors.service';
import { CreateAuthorInput } from './create-author.input';

@Resolver(() => Author) // Resolver cho kiểu Author
export class AuthorsResolver {
  constructor(private authorsService: AuthorsService) {}

  // ≈ GET /authors
  @Query(() => [Author], { name: 'authors' })
  findAll(): Author[] {
    this.authorsService.resetCounter();
    return this.authorsService.findAll();
  }

  // ≈ GET /authors/:id
  @Query(() => Author, { name: 'author' })
  findOne(@Args('id', { type: () => Int }) id: number): Author {
    this.authorsService.resetCounter();
    return this.authorsService.findOne(id);
  }

  // ≈ POST /authors
  @Mutation(() => Author, { name: 'createAuthor' })
  create(@Args('input') input: CreateAuthorInput): Author {
    this.authorsService.resetCounter();
    return this.authorsService.create(input);
  }

  /**
   * Field resolver: chỉ chạy KHI client yêu cầu field `posts`.
   * → Không hỏi posts thì không tốn query nào (không over-fetching).
   * → Nhưng query `authors { posts { title } }` sẽ chạy hàm này
   *   1 lần cho MỖI author ⇒ N+1 queries (xem log ở terminal).
   *   Lesson 6 sẽ giải quyết bằng DataLoader.
   */
  @ResolveField('posts', () => [Post])
  getPosts(@Parent() author: Author): Post[] {
    return this.authorsService.findPostsByAuthor(author.id);
  }
}
