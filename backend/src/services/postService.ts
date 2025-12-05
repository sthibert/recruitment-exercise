import posts from '../data/postsData';

interface Post {
    id: number;
    title: string;
    content: string;
    author: string;
    createdAt: Date;
}

function getPosts(filter: any): Post[] {
    let results = posts;
    if (filter && filter.author) {
        results = results.filter(p => p.author === filter.author);
    }
    return results;
}

function addPost(post: any): Post {
    const newPost: Post = {
        id: posts.length + 1,
        title: post.title,
        content: post.content,
        author: post.author,
        createdAt: new Date(),
    };
    posts.push(newPost);
    return newPost;
}

export default {
    getPosts,
    addPost
};
