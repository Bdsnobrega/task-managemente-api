import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Kafka, Consumer, EachMessagePayload } from 'kafkajs';

@Injectable()
export class KafkaConsumerService implements OnModuleInit {
  private readonly logger = new Logger(KafkaConsumerService.name);
  private consumer: Consumer;

  constructor(private readonly configService: ConfigService) {
    const kafka = new Kafka({
      clientId: this.configService.get<string>('KAFKA_CLIENT_ID')!,
      brokers: [this.configService.get<string>('KAFKA_BROKER')!],
    });

    this.consumer = kafka.consumer({
      groupId: this.configService.get<string>('KAFKA_GROUP_ID')!,
    });
  }

  async onModuleInit() {
    await this.consumer.connect();
    this.logger.log('Kafka consumer connected');

    await this.consumer.subscribe({
      topics: ['task-created', 'task-update', 'task-removed'],
      fromBeginning: false,
    });

    await this.consumer.run({
      eachMessage: async ({ topic, message }: EachMessagePayload) => {
        const value = message.value?.toString();
        this.logger.log(`[${topic}] Received: ${value}`);
      },
    });
  }

  async onModuDestroy() {
    await this.consumer.disconnect();
  }
}
