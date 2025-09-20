const { buildSchema } = require("graphql");
module.exports = buildSchema(`
    input UserInputData { # input type for creating a user
        email: String!
        name: String!
        password: String!
    }
    type Post { # Post type definition
        _id: ID!
        title: String!
        content: String!
        imageUrl: String!
        creator: User!
        createdAt: String!
    }
    type User { # User type definition
        _id: ID!
        email: String!
        name: String!
        status: String!
        password: String
        posts: [Post!]!
    }
    type AuthData {
        token: String!
        userId: String!
    }
    type PostData { # for paginated posts
        posts: [Post!]!
        totalPosts: Int!
    }
    input PostInputData { # input type for creating a post
        title: String!
        content: String!
        imageUrl: String!
    }
    type RootQuery {
        posts(page: Int): PostData!
        post(id: ID!): Post!
        user: User!
        login(email:String,password:String): AuthData!
    }
    type RootMutation {
        createUser(userInput: UserInputData): User!
        createPost(postInput: PostInputData): Post!
        updatePost(id: ID!, postInput: PostInputData): Post!
        deletePost(id: ID!): Boolean
        updateStatus(status: String!): User!
    }
    schema {
        query: RootQuery
        mutation: RootMutation
    }
`);
