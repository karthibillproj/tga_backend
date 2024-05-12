import { Injectable } from '@nestjs/common';
import * as amqp from 'amqplib';

@Injectable()
export class RabbitmqConsumerService {
    private readonly queue = 'task_queue';

    async consumeMessages(): Promise<void> {
        const connection = await amqp.connect('amqp://rabbitmq');
        const channel = await connection.createChannel();
        await channel.assertQueue(this.queue, { durable: true });
        console.log(`[Consumer] Waiting for messages in '${this.queue}'`);
        channel.consume(this.queue, (message: any) => {
            if (message !== null) {
                const content = message.content.toString();
                console.log(`[Consumer] Received '${content}'`);
                // Process the message here
                channel.ack(message);
            }
        });
    }
}
