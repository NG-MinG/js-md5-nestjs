// Slide 18 — Input Type (tương tự DTO trong REST)
import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateAuthorInput {
  @Field()
  name: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  bio?: string;
}
