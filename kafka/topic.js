const { Kafka } = require("kafkajs");

async function run() {
  try {
    const kafka = new Kafka({
      clientId: "myapp",
      brokers: ["localhost:9092"],
    });

    const admin = kafka.admin();
    console.log("Conecting...");
    await admin.connect();
    console.log("Connected");
    // A-M, N-Z
    await admin.createTopics({
      topics: [{ topic: "Users", numPartitions: 2 }],
    });
    console.log("Created Sucessfully the topic");
    await admin.disconnect();
  } catch (error) {
    console.error(`Something bad happened ${error}`);
  } finally {
    process.exit(0);
  }
}

run();
