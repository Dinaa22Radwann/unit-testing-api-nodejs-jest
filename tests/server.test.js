const app = require("../server");
const Post = require("../models/Post");
const mongoose = require("mongoose");
const supertest = require("supertest");
const { MongoMemoryServer } = require("mongodb-memory-server");

let mongo;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  const uri = mongo.getUri();

  await mongoose.connect(uri);
});

afterEach(async () => {
  const collections = mongoose.connection.collections;

  for (const key in collections) {
    await collections[key].deleteMany();
  }
});

afterAll(async () => {
  await mongoose.connection.close();
  await mongo.stop();
});

test("GET /api/posts", async () => {
  const post = await Post.create({ title: "Post 1", content: "Lorem ipsum" });

  const response = await supertest(app).get("/api/posts").expect(200);

  expect(Array.isArray(response.body)).toBeTruthy();
  expect(response.body.length).toBe(1);

  expect(response.body[0]._id.toString()).toBe(post._id.toString());
  expect(response.body[0].title).toBe(post.title);
  expect(response.body[0].content).toBe(post.content);
});

test("POST /api/posts", async () => {
  const data = { title: "Post 1", content: "Lorem ipsum" };

  const response = await supertest(app)
    .post("/api/posts")
    .send(data)
    .expect(200);

  expect(response.body._id).toBeTruthy();
  expect(response.body.title).toBe(data.title);
  expect(response.body.content).toBe(data.content);

  const post = await Post.findById(response.body._id);
  expect(post).toBeTruthy();
});

test("GET /api/posts/:id", async () => {
  const post = await Post.create({ title: "Post 1", content: "Lorem ipsum" });

  const response = await supertest(app)
    .get("/api/posts/" + post._id)
    .expect(200);

  expect(response.body._id.toString()).toBe(post._id.toString());
});

test("PATCH /api/posts/:id", async () => {
  const post = await Post.create({ title: "Post 1", content: "Lorem ipsum" });

  const data = { title: "New title", content: "dolor sit amet" };

  const response = await supertest(app)
    .patch("/api/posts/" + post._id)
    .send(data)
    .expect(200);

  expect(response.body.title).toBe(data.title);
  expect(response.body.content).toBe(data.content);
});

test("DELETE /api/posts/:id", async () => {
  const post = await Post.create({
    title: "Post 1",
    content: "Lorem ipsum",
  });

  await supertest(app)
    .delete("/api/posts/" + post._id)
    .expect(204);

  const deleted = await Post.findById(post._id);
  expect(deleted).toBeNull();
});