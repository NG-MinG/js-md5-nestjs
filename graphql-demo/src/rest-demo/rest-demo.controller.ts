// Slide 4–5 — REST API để so sánh Over-fetching & Under-fetching
import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';

const users = [
  {
    id: 1,
    name: 'Nguyen Van A',
    email: 'a@example.com',
    phone: '0901234567',
    address: 'Ha Noi',
    role: 'admin',
    createdAt: '2024-01-01',
    updatedAt: '2024-06-15',
  },
];

const posts = [
  { id: 1, userId: 1, title: 'Học GraphQL từ con số 0', content: '...', views: 120 },
  { id: 2, userId: 1, title: 'NestJS Code-First', content: '...', views: 80 },
];

const comments = [
  { id: 1, postId: 1, text: 'Bài hay quá!' },
  { id: 2, postId: 1, text: 'Cảm ơn tác giả' },
];

@Controller('rest')
export class RestDemoController {
  // Over-fetching: client chỉ cần name + email nhưng nhận về TẤT CẢ field
  @Get('users/:id')
  getUser(@Param('id', ParseIntPipe) id: number) {
    return users.find((u) => u.id === id);
  }

  // Under-fetching: muốn trang profile phải gọi thêm request thứ 2...
  @Get('users/:id/posts')
  getUserPosts(@Param('id', ParseIntPipe) id: number) {
    return posts.filter((p) => p.userId === id);
  }

  // ...rồi request thứ 3 ⇒ Waterfall Requests
  @Get('posts/:id/comments')
  getPostComments(@Param('id', ParseIntPipe) id: number) {
    return comments.filter((c) => c.postId === id);
  }
}
