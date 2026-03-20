import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  getStatus() {
    return {
      disciplina: 'Desenvolvimento Web Backend',
      modulo: 'Encontro 04',
      status: 'ok',
    };
  }
}
