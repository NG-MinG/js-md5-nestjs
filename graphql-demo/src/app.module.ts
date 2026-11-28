// Slide 13 — Cấu hình GraphQLModule với ApolloDriver
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

import { AuthorsModule } from './authors/authors.module';
import { ProductsModule } from './products/products.module';
import { RestDemoModule } from './rest-demo/rest-demo.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,

      // Code-first: NestJS quét @ObjectType/@Resolver và tự sinh schema (slide 14)
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      // Hoặc: autoSchemaFile: true  (sinh schema in-memory, không tạo file)

      // Bật GraphQL Playground tại /graphql
      playground: true,

      // Sắp xếp schema theo alphabet
      sortSchema: true,
    }),

    AuthorsModule, // Slide 16–19: Author / Post, Query, Mutation, N+1
    ProductsModule, // Slide 20–22: Hands-on Lab
    RestDemoModule, // Slide 4–5: REST để so sánh over/under-fetching
  ],
})
export class AppModule {}
