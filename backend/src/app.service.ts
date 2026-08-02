import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Product JWT API is running. Try GET /api/v1/products';
  }
}
