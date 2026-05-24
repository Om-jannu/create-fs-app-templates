import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return '{{PROJECT_NAME}} API is running!';
  }
}
