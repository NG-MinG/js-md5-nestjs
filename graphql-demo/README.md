# Demo Lesson 5 — GraphQL Fundamentals in NestJS

Source code demo bám theo slide (Code-First approach, NestJS 11 + Apollo).

## Chạy

```bash
npm install
npm run start:dev
```

- GraphQL Playground: http://localhost:3000/graphql
- REST (để so sánh): http://localhost:3000/rest/users/1

Khi app khởi động, file `src/schema.gql` sẽ được **tự động sinh ra** (slide 14), nên có thể mở nó ra cho lớp xem ngay lúc demo.

## Cấu trúc ↔ Slide

```
src/
├── main.ts
├── app.module.ts                  # Slide 13 – GraphQLModule + ApolloDriver + autoSchemaFile
├── schema.gql                     # Slide 14 – tự sinh, KHÔNG sửa tay
├── rest-demo/
│   └── rest-demo.controller.ts    # Slide 4–5 – REST: over-fetching / under-fetching
├── authors/
│   ├── author.model.ts            # Slide 16 – @ObjectType, @Field, field ẩn (password)
│   ├── post.model.ts              # Slide 16
│   ├── create-author.input.ts     # Slide 18 – @InputType
│   ├── authors.service.ts         # "DB" in-memory, in log mỗi câu query
│   ├── authors.resolver.ts        # Slide 17–19 – @Query, @Mutation, @ResolveField (N+1)
│   ├── posts.resolver.ts          # Query lồng 2 chiều Post ↔ Author
│   └── authors.module.ts
└── products/                      # Slide 20–22 – Hands-on Lab (đúng code trên slide)
    ├── product.model.ts
    ├── create-product.input.ts
    ├── products.resolver.ts
    └── products.module.ts
demo-queries.graphql               # Toàn bộ query/mutation để copy vào Playground
```

## Kịch bản demo gợi ý (~15 phút)

| # | Slide | Làm gì | Điểm nhấn |
|---|-------|--------|-----------|
| 1 | 4–5 | Mở `GET /rest/users/1`, rồi `/rest/users/1/posts`, `/rest/posts/1/comments` | Nhận 8 field dù chỉ cần 2; phải gọi 3 request liên tiếp |
| 2 | 6 | Chạy `UserWithPosts` | 1 request, đúng field cần. Xoá `posts` → terminal chỉ còn 1 DB query |
| 3 | 13–14 | Mở `app.module.ts` và `src/schema.gql` | Code TypeScript là nguồn sự thật duy nhất, schema được sinh ra từ code |
| 4 | 16 | Chạy `HiddenField` | Không có `@Field()` thì client không truy cập được `password` |
| 5 | 17–18 | `AllAuthors`, `OneAuthor`, `CreateAuthor` (+ dùng Variables) | Query ≈ GET, Mutation ≈ POST; Input Type ≈ DTO |
| 6 | 7 | `NotFound` | Lỗi nằm trong `errors[]`, `data.author = null`, HTTP 200 |
| 7 | 19 | `NPlusOne` và **nhìn terminal** | 3 authors ⇒ 4 DB queries; chạy `CreateAuthor` rồi chạy lại ⇒ 5 queries. Lesson 6 giải quyết bằng DataLoader |
| 8 | 20–22 | `CreateProduct` → `GetProducts` → `Introspection` | Lab hoàn chỉnh. Tab **DOCS/SCHEMA** của Playground có tài liệu tự động |

### Lưu ý khi trình bày slide 7 ("luôn trả về HTTP 200")
- Lỗi xảy ra **trong resolver** (ví dụ không tìm thấy author) → HTTP **200**, lỗi nằm trong `errors[]`.
- Lỗi **validate query** (sai tên field, sai kiểu dữ liệu, như demo `HiddenField`) → Apollo Server 4+ trả HTTP **400**.

Nên nói "GraphQL không dùng status code để biểu thị lỗi nghiệp vụ" thay vì "luôn 200".

## Phiên bản
NestJS 11, `@nestjs/graphql` 13, `@nestjs/apollo` 13, `@apollo/server` 5, `graphql` 16.
Mình cố ý **không dùng NestJS 12** vì từ bản đó NestJS chỉ hỗ trợ ESM (phải viết import kèm đuôi `.js`), sẽ khác với code trên slide.
