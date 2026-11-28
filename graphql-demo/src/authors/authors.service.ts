import { Injectable, NotFoundException } from '@nestjs/common';
import { Author } from './author.model';
import { Post } from './post.model';
import { CreateAuthorInput } from './create-author.input';

/**
 * "Database" giả lập trong bộ nhớ.
 * Mỗi hàm in ra một dòng log "🗄️ DB QUERY ..." để khi demo slide 19
 * (N+1 problem) nhìn terminal sẽ đếm được số câu query.
 */
@Injectable()
export class AuthorsService {
  private queryCount = 0;

  private authors: Author[] = [
    { id: 1, name: 'Nguyen Van A', email: 'a@example.com', bio: 'Backend dev', password: 'secret1', posts: [] },
    { id: 2, name: 'Tran Thi B', email: 'b@example.com', bio: 'Frontend dev', password: 'secret2', posts: [] },
    { id: 3, name: 'Le Van C', email: 'c@example.com', password: 'secret3', posts: [] },
  ];

  private posts: Omit<Post, 'author'>[] = [
    { id: 1, title: 'Học GraphQL từ con số 0', content: '...', authorId: 1 },
    { id: 2, title: 'NestJS Code-First', content: '...', authorId: 1 },
    { id: 3, title: 'React + Apollo Client', content: '...', authorId: 2 },
    { id: 4, title: 'CSS Grid nâng cao', authorId: 2 },
    { id: 5, title: 'Ghi chép DataLoader', authorId: 3 },
  ];

  private log(sql: string) {
    this.queryCount++;
    console.log(`🗄️  DB QUERY #${this.queryCount}: ${sql}`);
  }

  /** Gọi ở đầu mỗi request để reset bộ đếm (cho demo N+1 dễ nhìn) */
  resetCounter() {
    if (this.queryCount > 0) console.log('─'.repeat(50));
    this.queryCount = 0;
  }

  findAll(): Author[] {
    this.log('SELECT * FROM authors');
    return this.authors;
  }

  findOne(id: number): Author {
    this.log(`SELECT * FROM authors WHERE id = ${id}`);
    const author = this.authors.find((a) => a.id === id);
    if (!author) throw new NotFoundException(`Author #${id} không tồn tại`);
    return author;
  }

  findPostsByAuthor(authorId: number): Post[] {
    this.log(`SELECT * FROM posts WHERE authorId = ${authorId}`);
    return this.posts.filter((p) => p.authorId === authorId) as Post[];
  }

  findAllPosts(): Post[] {
    this.log('SELECT * FROM posts');
    return this.posts as Post[];
  }

  create(input: CreateAuthorInput): Author {
    this.log(`INSERT INTO authors (name, email) VALUES ('${input.name}', '${input.email}')`);
    const author: Author = {
      id: this.authors.length + 1,
      password: 'changeme',
      posts: [],
      ...input,
    };
    this.authors.push(author);
    return author;
  }
}
