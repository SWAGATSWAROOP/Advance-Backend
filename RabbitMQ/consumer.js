const amqp = require("amqplib");

async function connect() {
  try {
    const connection = await amqp.connect("amqp://localhost:5672");
    const channel = await connection.createChannel();
    const result = await channel.assertQueue("jobs");
    console.log("Waiting For Messages");
    channel.consume("jobs", (message) => {
      const msg = JSON.parse(message.content.toString());
      console.log(`Received job with input ${msg.number}`);
      channel.ack(message);
    });
  } catch (error) {
    console.error(error);
  }
}

connect();
