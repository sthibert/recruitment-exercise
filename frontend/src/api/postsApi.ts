const SECRET = import.meta.env.VITE_SECRET;

export async function getPosts() {
    const res = await fetch('http://localhost:3000/posts', {
        headers: {'x-api-secret': SECRET}
    });
    if (!res.ok) throw new Error('Failed to fetch posts');
    return res.json();
}

export async function createPost(post: any) {
    const res = await fetch('http://localhost:3000/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-secret': SECRET
        },
        body: JSON.stringify(post)
    });
    if (!res.ok) throw new Error('Failed to create post');
    return res.json();
}
