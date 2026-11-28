// Field resolver cho Post.author → cho phép query lồng 2 chiều
// post → author → posts ... (đồ thị — "Graph" trong GraphQL)
import { Resolver, Query, ResolveField, Parent } from '@nestjs/graphql';
import { Post } from './post.model';
import { Author } from './author.model';
import { AuthorsService } from './authors.service';

@Resolver(() => Post)
export class PostsResolver {
  constructor(private authorsService: AuthorsService) {}

  @Query(() => [Post], { name: 'posts' })
  findAll(): Post[] {
    this.authorsService.resetCounter();
    return this.authorsService.findAllPosts();
  }

  @ResolveField('author', () => Author)
  getAuthor(@Parent() post: Post): Author {
    return this.authorsService.findOne(post.authorId);
  }
}
