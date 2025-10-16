export const collections = {
  users: [
    { key: "id", value: "string" },
    { key: "created", value: "string.date" },
    { key: "updated", value: "string.date" },
    { key: "name", value: "string" },
    { key: "email", value: "string.email" },
    { key: "password", value: "string>=8" },
  ],
  challenges: [
    { key: "id", value: "string" },
    { key: "created", value: "string.date" },
    { key: "updated", value: "string.date" },
    { key: "name", value: "string" },
  ],
  challengesDetails: [
    { key: "id", value: "string" },
    { key: "created", value: "string.date" },
    { key: "updated", value: "string.date" },
    { key: "challengeId", relation: "challenges", from: "challengesDetails.challengeId", to: "challenges.id" },
    { key: "name", value: "string" },
    { key: "description", value: "string" },
    { key: "hint", value: "string" },
    { key: "flag", value: "string" },
    { key: "points", value: "number" },
    { key: "status", value: "string" },
  ],
  submissions: [
    { key: "id", value: "string" },
    { key: "created", value: "string.date" },
    { key: "updated", value: "string.date" },
    { key: "userId", relation: "users", from: "submissions.userId", to: "users.id" },
    { key: "challengeId", relation: "challenges", from: "submissions.challengeId", to: "challenges.id" },
    { key: "flag", value: "string" },
    { key: "isCorrect", value: "boolean" },
  ],

}