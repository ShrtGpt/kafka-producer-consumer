import { Module } from '@nestjs/common';
import { KafkaService } from './producer.service';
import { ConsumerService } from './consumer.service';

@Module({
  providers: [KafkaService, ConsumerService],
  exports: [KafkaService, ConsumerService],
})
export class KafkaModule {}
