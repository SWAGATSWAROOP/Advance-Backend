const amqp = require("amqplib");

// Push Method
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

//Pull method

const amqp = require("amqplib");

async function connect() {
  try {
    const connection = await amqp.connect("amqp://localhost:5672");
    const channel = await connection.createChannel();
    await channel.assertQueue("jobs");
    console.log("Waiting for messages...");

    // Function to fetch a message from the queue
    async function fetchMessage() {
      const message = await channel.get("jobs", { noAck: false });
      if (message) {
        const msgContent = JSON.parse(message.content.toString());
        console.log(`Received job with input ${msgContent.number}`);
        // Acknowledge the message
        channel.ack(message);
      } else {
        console.log("No messages in queue");
      }
    }

    // Example: Fetch a message every 5 seconds
    setInterval(fetchMessage, 5000);
  } catch (error) {
    console.error(error);
  }
}

connect();
