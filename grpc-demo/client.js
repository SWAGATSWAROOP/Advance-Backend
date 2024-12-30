const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const packageDef = protoLoader.loadSync("todo.proto", {});
const grpcObject = grpc.loadPackageDefinition(packageDef);
const todoPackage = grpcObject.todoPackage;

const text = process.argv[2];
const client = new todoPackage.Todo(
  "localhost:4000",
  grpc.credentials.createInsecure()
);

client.createTodo(
  {
    id: -1,
    text: text,
  },
  (err, response) => {
    console.log(
      "Received Response from the server " + JSON.stringify(response)
    );
  }
);

// client.readTodos({}, (err, response) => {
//   //   console.log("Received Reposne from the server" + JSON.stringify(response));
//   if (response) response.items.forEach((i) => console.log(i));
// });

const streamMessage = client.readTodosStream();

streamMessage.on("data", (item) => {
  console.log("Received message from string" + JSON.stringify(item));
});

streamMessage.on("end", () => console.log("Server is done"));
