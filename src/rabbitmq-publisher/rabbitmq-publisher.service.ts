import { Injectable } from '@nestjs/common';
import * as amqp from 'amqplib';

@Injectable()
export class RabbitmqPublisherService {
  private readonly queue = 'task_queue';

  async publishMessage(message: string): Promise<void> {
    const connection = await amqp.connect('amqp://rabbitmq');
    const channel = await connection.createChannel();
    await channel.assertQueue(this.queue, { durable: true });
    channel.sendToQueue(this.queue, Buffer.from(message), { persistent: true });
    console.log(`[Publisher] Sent '${message}'`);
    await channel.close();
    await connection.close();
  }
}
