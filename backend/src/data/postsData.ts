interface Post {
    id: number;
    title: string;
    content: string;
    author: string;
    createdAt: Date;
}

const posts: Post[] = [
    {
        id: 1,
        title: "Welcome to the Blog!",
        content: "This is the very first post on our blog. Stay tuned for more updates!",
        author: "Alice",
        createdAt: new Date('2024-01-01T10:00:00Z')
    },
    {
        id: 2,
        title: "Getting Started with TypeScript",
        content: "TypeScript brings type safety to JavaScript. Let's explore its features!",
        author: "Bob",
        createdAt: new Date('2024-01-02T11:00:00Z')
    },
    {
        id: 3,
        title: "Express.js Tips",
        content: "Learn how to build robust APIs with Express.js in Node.js.",
        author: "Charlie",
        createdAt: new Date('2024-01-03T12:00:00Z')
    },
    {
        id: 4,
        title: "React Hooks in Depth",
        content: "Hooks make React code cleaner and more reusable. Discover useState and useEffect!",
        author: "Diana",
        createdAt: new Date('2024-01-04T13:00:00Z')
    },
    {
        id: 5,
        title: "Understanding Async/Await",
        content: "Async/await simplifies asynchronous code in JavaScript. Here's how to use it.",
        author: "Eve",
        createdAt: new Date('2024-01-05T14:00:00Z')
    },
    {
        id: 6,
        title: "REST vs GraphQL",
        content: "Compare REST APIs and GraphQL to choose the right one for your project.",
        author: "Frank",
        createdAt: new Date('2024-01-06T15:00:00Z')
    },
    {
        id: 7,
        title: "Deploying to the Cloud",
        content: "A guide to deploying Node.js applications to AWS and Azure.",
        author: "Grace",
        createdAt: new Date('2024-01-07T16:00:00Z')
    },
    {
        id: 8,
        title: "Unit Testing with Jest",
        content: "Jest makes testing JavaScript applications easy and fun.",
        author: "Henry",
        createdAt: new Date('2024-01-08T17:00:00Z')
    },
    {
        id: 9,
        title: "CSS Grid Layout",
        content: "Master modern layouts with CSS Grid and Flexbox.",
        author: "Ivy",
        createdAt: new Date('2024-01-09T18:00:00Z')
    },
    {
        id: 10,
        title: "Accessibility in Web Apps",
        content: "Make your web applications accessible to everyone.",
        author: "Jack",
        createdAt: new Date('2024-01-10T19:00:00Z')
    },
    {
        id: 11,
        title: "Custom Post #11",
        content: "This is a unique post with id 11. It covers topic #11 in detail.",
        author: "Author1",
        createdAt: new Date('2024-02-01T08:00:00Z')
    },
    {
        id: 12,
        title: "Custom Post #12",
        content: "This is a unique post with id 12. It covers topic #12 in detail.",
        author: "Author2",
        createdAt: new Date('2024-02-02T09:00:00Z')
    },
    {
        id: 13,
        title: "Custom Post #13",
        content: "This is a unique post with id 13. It covers topic #13 in detail.",
        author: "Author3",
        createdAt: new Date('2024-02-03T10:00:00Z')
    },
    {
        id: 14,
        title: "Custom Post #14",
        content: "This is a unique post with id 14. It covers topic #14 in detail.",
        author: "Author4",
        createdAt: new Date('2024-02-04T11:00:00Z')
    },
    {
        id: 15,
        title: "Custom Post #15",
        content: "This is a unique post with id 15. It covers topic #15 in detail.",
        author: "Author5",
        createdAt: new Date('2024-02-05T12:00:00Z')
    },
    {
        id: 16,
        title: "Custom Post #16",
        content: "This is a unique post with id 16. It covers topic #16 in detail.",
        author: "Author6",
        createdAt: new Date('2024-02-06T13:00:00Z')
    },
    {
        id: 17,
        title: "Custom Post #17",
        content: "This is a unique post with id 17. It covers topic #17 in detail.",
        author: "Author7",
        createdAt: new Date('2024-02-07T14:00:00Z')
    },
    {
        id: 18,
        title: "Custom Post #18",
        content: "This is a unique post with id 18. It covers topic #18 in detail.",
        author: "Author8",
        createdAt: new Date('2024-02-08T15:00:00Z')
    },
    {
        id: 19,
        title: "Custom Post #19",
        content: "This is a unique post with id 19. It covers topic #19 in detail.",
        author: "Author9",
        createdAt: new Date('2024-02-09T16:00:00Z')
    },
    {
        id: 20,
        title: "Custom Post #20",
        content: "This is a unique post with id 20. It covers topic #20 in detail.",
        author: "Author10",
        createdAt: new Date('2024-02-10T17:00:00Z')
    },
    {
        id: 21,
        title: "Custom Post #21",
        content: "This is a unique post with id 21. It covers topic #21 in detail.",
        author: "Author11",
        createdAt: new Date('2024-02-11T18:00:00Z')
    },
    {
        id: 22,
        title: "Custom Post #22",
        content: "This is a unique post with id 22. It covers topic #22 in detail.",
        author: "Author12",
        createdAt: new Date('2024-02-12T19:00:00Z')
    },
    {
        id: 23,
        title: "Custom Post #23",
        content: "This is a unique post with id 23. It covers topic #23 in detail.",
        author: "Author13",
        createdAt: new Date('2024-02-13T20:00:00Z')
    },
    {
        id: 24,
        title: "Custom Post #24",
        content: "This is a unique post with id 24. It covers topic #24 in detail.",
        author: "Author14",
        createdAt: new Date('2024-02-14T21:00:00Z')
    },
    {
        id: 25,
        title: "Custom Post #25",
        content: "This is a unique post with id 25. It covers topic #25 in detail.",
        author: "Author15",
        createdAt: new Date('2024-02-15T22:00:00Z')
    },
    {
        id: 26,
        title: "Custom Post #26",
        content: "This is a unique post with id 26. It covers topic #26 in detail.",
        author: "Author1",
        createdAt: new Date('2024-02-16T08:00:00Z')
    },
    {
        id: 27,
        title: "Custom Post #27",
        content: "This is a unique post with id 27. It covers topic #27 in detail.",
        author: "Author2",
        createdAt: new Date('2024-02-17T09:00:00Z')
    },
    {
        id: 28,
        title: "Custom Post #28",
        content: "This is a unique post with id 28. It covers topic #28 in detail.",
        author: "Author3",
        createdAt: new Date('2024-02-18T10:00:00Z')
    },
    {
        id: 29,
        title: "Custom Post #29",
        content: "This is a unique post with id 29. It covers topic #29 in detail.",
        author: "Author4",
        createdAt: new Date('2024-02-19T11:00:00Z')
    },
    {
        id: 30,
        title: "Custom Post #30",
        content: "This is a unique post with id 30. It covers topic #30 in detail.",
        author: "Author5",
        createdAt: new Date('2024-02-20T12:00:00Z')
    },
    {
        id: 31,
        title: "Custom Post #31",
        content: "This is a unique post with id 31. It covers topic #31 in detail.",
        author: "Author6",
        createdAt: new Date('2024-02-21T13:00:00Z')
    },
    {
        id: 32,
        title: "Custom Post #32",
        content: "This is a unique post with id 32. It covers topic #32 in detail.",
        author: "Author7",
        createdAt: new Date('2024-02-22T14:00:00Z')
    },
    {
        id: 33,
        title: "Custom Post #33",
        content: "This is a unique post with id 33. It covers topic #33 in detail.",
        author: "Author8",
        createdAt: new Date('2024-02-23T15:00:00Z')
    },
    {
        id: 34,
        title: "Custom Post #34",
        content: "This is a unique post with id 34. It covers topic #34 in detail.",
        author: "Author9",
        createdAt: new Date('2024-02-24T16:00:00Z')
    },
    {
        id: 35,
        title: "Custom Post #35",
        content: "This is a unique post with id 35. It covers topic #35 in detail.",
        author: "Author10",
        createdAt: new Date('2024-02-25T17:00:00Z')
    },
    {
        id: 36,
        title: "Custom Post #36",
        content: "This is a unique post with id 36. It covers topic #36 in detail.",
        author: "Author11",
        createdAt: new Date('2024-02-26T18:00:00Z')
    },
    {
        id: 37,
        title: "Custom Post #37",
        content: "This is a unique post with id 37. It covers topic #37 in detail.",
        author: "Author12",
        createdAt: new Date('2024-02-27T19:00:00Z')
    },
    {
        id: 38,
        title: "Custom Post #38",
        content: "This is a unique post with id 38. It covers topic #38 in detail.",
        author: "Author13",
        createdAt: new Date('2024-02-28T20:00:00Z')
    },
    {
        id: 39,
        title: "Custom Post #39",
        content: "This is a unique post with id 39. It covers topic #39 in detail.",
        author: "Author14",
        createdAt: new Date('2024-02-29T21:00:00Z')
    },
    {
        id: 40,
        title: "Custom Post #40",
        content: "This is a unique post with id 40. It covers topic #40 in detail.",
        author: "Author15",
        createdAt: new Date('2024-03-01T22:00:00Z')
    },
    {
        id: 41,
        title: "Custom Post #41",
        content: "This is a unique post with id 41. It covers topic #41 in detail.",
        author: "Author1",
        createdAt: new Date('2024-03-02T08:00:00Z')
    },
    {
        id: 42,
        title: "Custom Post #42",
        content: "This is a unique post with id 42. It covers topic #42 in detail.",
        author: "Author2",
        createdAt: new Date('2024-03-03T09:00:00Z')
    },
    {
        id: 43,
        title: "Custom Post #43",
        content: "This is a unique post with id 43. It covers topic #43 in detail.",
        author: "Author3",
        createdAt: new Date('2024-03-04T10:00:00Z')
    },
    {
        id: 44,
        title: "Custom Post #44",
        content: "This is a unique post with id 44. It covers topic #44 in detail.",
        author: "Author4",
        createdAt: new Date('2024-03-05T11:00:00Z')
    },
    {
        id: 45,
        title: "Custom Post #45",
        content: "This is a unique post with id 45. It covers topic #45 in detail.",
        author: "Author5",
        createdAt: new Date('2024-03-06T12:00:00Z')
    },
    {
        id: 46,
        title: "Custom Post #46",
        content: "This is a unique post with id 46. It covers topic #46 in detail.",
        author: "Author6",
        createdAt: new Date('2024-03-07T13:00:00Z')
    },
    {
        id: 47,
        title: "Custom Post #47",
        content: "This is a unique post with id 47. It covers topic #47 in detail.",
        author: "Author7",
        createdAt: new Date('2024-03-08T14:00:00Z')
    },
    {
        id: 48,
        title: "Custom Post #48",
        content: "This is a unique post with id 48. It covers topic #48 in detail.",
        author: "Author8",
        createdAt: new Date('2024-03-09T15:00:00Z')
    },
    {
        id: 49,
        title: "Custom Post #49",
        content: "This is a unique post with id 49. It covers topic #49 in detail.",
        author: "Author9",
        createdAt: new Date('2024-03-10T16:00:00Z')
    },
    {
        id: 50,
        title: "Custom Post #50",
        content: "This is a unique post with id 50. It covers topic #50 in detail.",
        author: "Author10",
        createdAt: new Date('2024-03-11T17:00:00Z')
    },
    {
        id: 51,
        title: "Custom Post #51",
        content: "This is a unique post with id 51. It covers topic #51 in detail.",
        author: "Author11",
        createdAt: new Date('2024-03-12T18:00:00Z')
    },
    {
        id: 52,
        title: "Custom Post #52",
        content: "This is a unique post with id 52. It covers topic #52 in detail.",
        author: "Author12",
        createdAt: new Date('2024-03-13T19:00:00Z')
    },
    {
        id: 53,
        title: "Custom Post #53",
        content: "This is a unique post with id 53. It covers topic #53 in detail.",
        author: "Author13",
        createdAt: new Date('2024-03-14T20:00:00Z')
    },
    {
        id: 54,
        title: "Custom Post #54",
        content: "This is a unique post with id 54. It covers topic #54 in detail.",
        author: "Author14",
        createdAt: new Date('2024-03-15T21:00:00Z')
    },
    {
        id: 55,
        title: "Custom Post #55",
        content: "This is a unique post with id 55. It covers topic #55 in detail.",
        author: "Author15",
        createdAt: new Date('2024-03-16T22:00:00Z')
    },
    {
        id: 56,
        title: "Custom Post #56",
        content: "This is a unique post with id 56. It covers topic #56 in detail.",
        author: "Author1",
        createdAt: new Date('2024-03-17T08:00:00Z')
    },
    {
        id: 57,
        title: "Custom Post #57",
        content: "This is a unique post with id 57. It covers topic #57 in detail.",
        author: "Author2",
        createdAt: new Date('2024-03-18T09:00:00Z')
    },
    {
        id: 58,
        title: "Custom Post #58",
        content: "This is a unique post with id 58. It covers topic #58 in detail.",
        author: "Author3",
        createdAt: new Date('2024-03-19T10:00:00Z')
    },
    {
        id: 59,
        title: "Custom Post #59",
        content: "This is a unique post with id 59. It covers topic #59 in detail.",
        author: "Author4",
        createdAt: new Date('2024-03-20T11:00:00Z')
    },
    {
        id: 60,
        title: "Custom Post #60",
        content: "This is a unique post with id 60. It covers topic #60 in detail.",
        author: "Author5",
        createdAt: new Date('2024-03-21T12:00:00Z')
    },
    {
        id: 61,
        title: "Custom Post #61",
        content: "This is a unique post with id 61. It covers topic #61 in detail.",
        author: "Author6",
        createdAt: new Date('2024-03-22T13:00:00Z')
    },
    {
        id: 62,
        title: "Custom Post #62",
        content: "This is a unique post with id 62. It covers topic #62 in detail.",
        author: "Author7",
        createdAt: new Date('2024-03-23T14:00:00Z')
    },
    {
        id: 63,
        title: "Custom Post #63",
        content: "This is a unique post with id 63. It covers topic #63 in detail.",
        author: "Author8",
        createdAt: new Date('2024-03-24T15:00:00Z')
    },
    {
        id: 64,
        title: "Custom Post #64",
        content: "This is a unique post with id 64. It covers topic #64 in detail.",
        author: "Author9",
        createdAt: new Date('2024-03-25T16:00:00Z')
    },
    {
        id: 65,
        title: "Custom Post #65",
        content: "This is a unique post with id 65. It covers topic #65 in detail.",
        author: "Author10",
        createdAt: new Date('2024-03-26T17:00:00Z')
    },
    {
        id: 66,
        title: "Custom Post #66",
        content: "This is a unique post with id 66. It covers topic #66 in detail.",
        author: "Author11",
        createdAt: new Date('2024-03-27T18:00:00Z')
    },
    {
        id: 67,
        title: "Custom Post #67",
        content: "This is a unique post with id 67. It covers topic #67 in detail.",
        author: "Author12",
        createdAt: new Date('2024-03-28T19:00:00Z')
    },
    {
        id: 68,
        title: "Custom Post #68",
        content: "This is a unique post with id 68. It covers topic #68 in detail.",
        author: "Author13",
        createdAt: new Date('2024-03-29T20:00:00Z')
    },
    {
        id: 69,
        title: "Custom Post #69",
        content: "This is a unique post with id 69. It covers topic #69 in detail.",
        author: "Author14",
        createdAt: new Date('2024-03-30T21:00:00Z')
    },
    {
        id: 70,
        title: "Custom Post #70",
        content: "This is a unique post with id 70. It covers topic #70 in detail.",
        author: "Author15",
        createdAt: new Date('2024-03-31T22:00:00Z')
    },
    {
        id: 71,
        title: "Custom Post #71",
        content: "This is a unique post with id 71. It covers topic #71 in detail.",
        author: "Author1",
        createdAt: new Date('2024-04-01T08:00:00Z')
    },
    {
        id: 72,
        title: "Custom Post #72",
        content: "This is a unique post with id 72. It covers topic #72 in detail.",
        author: "Author2",
        createdAt: new Date('2024-04-02T09:00:00Z')
    },
    {
        id: 73,
        title: "Custom Post #73",
        content: "This is a unique post with id 73. It covers topic #73 in detail.",
        author: "Author3",
        createdAt: new Date('2024-04-03T10:00:00Z')
    },
    {
        id: 74,
        title: "Custom Post #74",
        content: "This is a unique post with id 74. It covers topic #74 in detail.",
        author: "Author4",
        createdAt: new Date('2024-04-04T11:00:00Z')
    },
    {
        id: 75,
        title: "Custom Post #75",
        content: "This is a unique post with id 75. It covers topic #75 in detail.",
        author: "Author5",
        createdAt: new Date('2024-04-05T12:00:00Z')
    },
    {
        id: 76,
        title: "Custom Post #76",
        content: "This is a unique post with id 76. It covers topic #76 in detail.",
        author: "Author6",
        createdAt: new Date('2024-04-06T13:00:00Z')
    },
    {
        id: 77,
        title: "Custom Post #77",
        content: "This is a unique post with id 77. It covers topic #77 in detail.",
        author: "Author7",
        createdAt: new Date('2024-04-07T14:00:00Z')
    },
    {
        id: 78,
        title: "Custom Post #78",
        content: "This is a unique post with id 78. It covers topic #78 in detail.",
        author: "Author8",
        createdAt: new Date('2024-04-08T15:00:00Z')
    },
    {
        id: 79,
        title: "Custom Post #79",
        content: "This is a unique post with id 79. It covers topic #79 in detail.",
        author: "Author9",
        createdAt: new Date('2024-04-09T16:00:00Z')
    },
    {
        id: 80,
        title: "Custom Post #80",
        content: "This is a unique post with id 80. It covers topic #80 in detail.",
        author: "Author10",
        createdAt: new Date('2024-04-10T17:00:00Z')
    },
    {
        id: 81,
        title: "Custom Post #81",
        content: "This is a unique post with id 81. It covers topic #81 in detail.",
        author: "Author11",
        createdAt: new Date('2024-04-11T18:00:00Z')
    },
    {
        id: 82,
        title: "Custom Post #82",
        content: "This is a unique post with id 82. It covers topic #82 in detail.",
        author: "Author12",
        createdAt: new Date('2024-04-12T19:00:00Z')
    },
    {
        id: 83,
        title: "Custom Post #83",
        content: "This is a unique post with id 83. It covers topic #83 in detail.",
        author: "Author13",
        createdAt: new Date('2024-04-13T20:00:00Z')
    },
    {
        id: 84,
        title: "Custom Post #84",
        content: "This is a unique post with id 84. It covers topic #84 in detail.",
        author: "Author14",
        createdAt: new Date('2024-04-14T21:00:00Z')
    },
    {
        id: 85,
        title: "Custom Post #85",
        content: "This is a unique post with id 85. It covers topic #85 in detail.",
        author: "Author15",
        createdAt: new Date('2024-04-15T22:00:00Z')
    },
    {
        id: 86,
        title: "Custom Post #86",
        content: "This is a unique post with id 86. It covers topic #86 in detail.",
        author: "Author1",
        createdAt: new Date('2024-04-16T08:00:00Z')
    },
    {
        id: 87,
        title: "Custom Post #87",
        content: "This is a unique post with id 87. It covers topic #87 in detail.",
        author: "Author2",
        createdAt: new Date('2024-04-17T09:00:00Z')
    },
    {
        id: 88,
        title: "Custom Post #88",
        content: "This is a unique post with id 88. It covers topic #88 in detail.",
        author: "Author3",
        createdAt: new Date('2024-04-18T10:00:00Z')
    },
    {
        id: 89,
        title: "Custom Post #89",
        content: "This is a unique post with id 89. It covers topic #89 in detail.",
        author: "Author4",
        createdAt: new Date('2024-04-19T11:00:00Z')
    },
    {
        id: 90,
        title: "Custom Post #90",
        content: "This is a unique post with id 90. It covers topic #90 in detail.",
        author: "Author5",
        createdAt: new Date('2024-04-20T12:00:00Z')
    },
    {
        id: 91,
        title: "Custom Post #91",
        content: "This is a unique post with id 91. It covers topic #91 in detail.",
        author: "Author6",
        createdAt: new Date('2024-04-21T13:00:00Z')
    },
    {
        id: 92,
        title: "Custom Post #92",
        content: "This is a unique post with id 92. It covers topic #92 in detail.",
        author: "Author7",
        createdAt: new Date('2024-04-22T14:00:00Z')
    },
    {
        id: 93,
        title: "Custom Post #93",
        content: "This is a unique post with id 93. It covers topic #93 in detail.",
        author: "Author8",
        createdAt: new Date('2024-04-23T15:00:00Z')
    },
    {
        id: 94,
        title: "Custom Post #94",
        content: "This is a unique post with id 94. It covers topic #94 in detail.",
        author: "Author9",
        createdAt: new Date('2024-04-24T16:00:00Z')
    },
    {
        id: 95,
        title: "Custom Post #95",
        content: "This is a unique post with id 95. It covers topic #95 in detail.",
        author: "Author10",
        createdAt: new Date('2024-04-25T17:00:00Z')
    },
    {
        id: 96,
        title: "Custom Post #96",
        content: "This is a unique post with id 96. It covers topic #96 in detail.",
        author: "Author11",
        createdAt: new Date('2024-04-26T18:00:00Z')
    },
    {
        id: 97,
        title: "Custom Post #97",
        content: "This is a unique post with id 97. It covers topic #97 in detail.",
        author: "Author12",
        createdAt: new Date('2024-04-27T19:00:00Z')
    },
    {
        id: 98,
        title: "Custom Post #98",
        content: "This is a unique post with id 98. It covers topic #98 in detail.",
        author: "Author13",
        createdAt: new Date('2024-04-28T20:00:00Z')
    },
    {
        id: 99,
        title: "Custom Post #99",
        content: "This is a unique post with id 99. It covers topic #99 in detail.",
        author: "Author14",
        createdAt: new Date('2024-04-29T21:00:00Z')
    },
    {
        id: 100,
        title: "Custom Post #100",
        content: "This is a unique post with id 100. It covers topic #100 in detail.",
        author: "Author15",
        createdAt: new Date('2024-04-30T22:00:00Z')
    }
];

export default posts;

