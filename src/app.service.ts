import { Injectable } from '@nestjs/common';
import { KafkaService } from './kafka/producer.service';

@Injectable()
export class AppService {
  constructor(private readonly kafkaService: KafkaService) {}

  async getHello() {
    await this.kafkaService.produce('test-topic', {
      messages: [{ value: 'Hello World!' }],
    });
    return 'Message sent to Kafka topic!';
  }
}
