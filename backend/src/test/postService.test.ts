import {test, expect} from 'vitest';
import postService from '../services/postService';

test('returns posts for given author', () => {
    const posts = postService.getPosts({author: 'alice'});
    expect(posts.length).toBeGreaterThan(0);
});
