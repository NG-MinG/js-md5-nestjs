import { Module } from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { AuthorsResolver } from './authors.resolver';
import { PostsResolver } from './posts.resolver';

@Module({
  providers: [AuthorsService, AuthorsResolver, PostsResolver],
  exports: [AuthorsService],
})
export class AuthorsModule {}
