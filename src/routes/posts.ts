import express from "express";
import { esClient } from "../services/elastic";

const router = express.Router();
const INDEX = "blog-posts";

// by title + text
router.get("/search", async (req: express.Request, res: express.Response) => {
  const { q } = req.query;

  if (!q || typeof q !== "string") {
    return res.status(400).json({
      error: 'Query parameter "q" is required and must be a string.',
    });
  }

  const result = await esClient.search({
    index: INDEX,
    query: {
      multi_match: {
        query: q,
        fields: ["title", "content"],
      },
    },
  });

  return res.json(result.hits.hits);
});

// by author
router.get(
  "/author/:name",
  async (req: express.Request, res: express.Response) => {
    const { name } = req.params;

    const result = await esClient.search({
      index: INDEX,
      query: {
        match: {
          author: name,
        },
      },
    });

    return res.json(result.hits.hits);
  }
);

// by tags
router.get(
  "/tag/:name",
  async (req: express.Request, res: express.Response) => {
    const { name } = req.params;

    const result = await esClient.search({
      index: INDEX,
      query: {
        match: {
          tags: name,
        },
        // term: {
        //     "tags.keyword": name
        // }
      },
    });

    return res.json(result.hits.hits);
  }
);

// mulitple tags debug
// router.get("/tags", async (req: express.Request, res: express.Response) => {
//   const { tags } = req.query;

//   const tagList = typeof tags === "string" ? tags.split(",") : [];

//   const result = await esClient.search({
//     index: INDEX,
//     query: {
//       terms: {
//         "tags.keyword": tagList,
//       },
//     },
//   });

//   return res.json(result.hits.hits);
// });

// by date range
router.get("/date", async (req: express.Request, res: express.Response) => {
  const { from, to } = req.query;

  const result = await esClient.search({
    index: INDEX,
    query: {
      range: {
        createdAt: {
          gte: from,
          lte: to,
        },
      },
    },
  });

  return res.json(result.hits.hits);
});

export default router;
