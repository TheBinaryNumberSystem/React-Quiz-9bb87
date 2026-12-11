import data from "../../data/questions.json" with { type: "json" };

export default async () => {
  return Response.json(data.questions);
};

export const config = {
  path: "/api/questions",
};
