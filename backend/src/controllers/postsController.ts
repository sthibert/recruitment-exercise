import postService from '../services/postService';

const SECRET = 'supersecretkey';

export function getPosts(req: any, res: any): void {
    if (req.headers['x-api-secret'] !== SECRET) {
        res.status(403).json({error: 'Forbidden: Invalid secret'});
        return;
    }
    try {
        const start = Date.now();
        while (Date.now() - start < 1000) {
        } // block for 1000ms
        const posts = postService.getPosts(req.query);
        res.json(posts);
    } catch (error: any) {
        res.status(500).send(error.stack);
    }
}

export function createPost(req: any, res: any): void {
    if (req.headers['x-api-secret'] !== SECRET) {
        res.status(403).json({error: 'Forbidden: Invalid secret'});
        return;
    }
    try {
        const newPost = postService.addPost(req.body);
        res.status(201).json(newPost);
    } catch (error: any) {
        res.status(500).send(error.stack);
    }
}
