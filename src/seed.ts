import { faker } from "@faker-js/faker";
import { esClient } from "./services/elastic";

const INDEX = "blog-posts";

async function seedPosts(count = 100) {
  for (let i = 0; i < count; i++) {
    await esClient.index({
      index: INDEX,
      document: {
        title: faker.lorem.sentence(),
        content: faker.lorem.paragraphs(6),
        author: faker.person.fullName(),
        tags: faker.lorem.words(3).split(" "),
        createdAt: faker.date.recent({ days: 30 }).toISOString(),
      },
    });
  }

  await esClient.indices.refresh({ index: INDEX });
  console.log(`${count} fake blog posts inserted.`);
}

seedPosts();
