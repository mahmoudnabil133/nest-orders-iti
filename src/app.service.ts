import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  test(body: any) {
    const name: string = body.name;
    const age: number = body.age;
    return name + age;
  }

  getUserName(): string {
    const user: { name: string } | null = null;
    const name: string = user?.name;
    return name;
  }
}
