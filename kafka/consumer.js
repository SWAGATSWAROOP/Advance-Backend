const { Kafka } = require("kafkajs");

// const msg = process.argv[2];
async function run() {
  try {
    const kafka = new Kafka({
      clientId: "myapp",
      brokers: ["localhost:9092"],
    });

    const consumer = kafka.consumer({ groupId: "test" });
    console.log("Conecting...");
    await consumer.connect();
    console.log("Connected");
    // // A-M 0,N-Z 1
    await consumer.subscribe({
      fromBeginning: true,
      topic: "Users",
    });

    await consumer.run({
      eachMessage: async (result) => {
        console.log(
          `RVD Msg ${result.message.value} on partition ${result.partition}`
        );
      },
    });
  } catch (error) {
    console.error(`Something bad happened ${error}`);
  }
}

run();
