// Slide 21 — Lab bước 3: Resolver (giữ đúng code trên slide, lưu dữ liệu in-memory)
import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { Product } from './product.model';
import { CreateProductInput } from './create-product.input';

@Resolver(() => Product)
export class ProductsResolver {
  private products: Product[] = [];
  private idCounter = 1;

  @Query(() => [Product], { name: 'getProducts' })
  findAll(): Product[] {
    return this.products;
  }

  // nullable: true → không tìm thấy thì trả về null thay vì lỗi
  @Query(() => Product, { name: 'getProduct', nullable: true })
  findOne(@Args('id', { type: () => Int }) id: number): Product {
    return this.products.find((p) => p.id === id);
  }

  @Mutation(() => Product, { name: 'createProduct' })
  create(@Args('input') input: CreateProductInput): Product {
    const product = { id: this.idCounter++, ...input };
    this.products.push(product);
    return product;
  }
}
