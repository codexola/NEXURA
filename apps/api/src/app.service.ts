import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  health() {
    return {
      name: 'NEXURA Enterprise OS API',
      status: 'ok',
      time: new Date().toISOString(),
    };
  }
}
