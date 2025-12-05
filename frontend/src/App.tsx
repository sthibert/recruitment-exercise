import React, {useEffect, useState} from 'react';
import {getPosts} from './api/postsApi';
import PostList from './components/PostList';
import NewPostForm from './components/NewPostForm';

import './App.css';

function App() {
    const [loading, setLoading] = useState(false);
    const [posts, setPosts] = useState<any>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getPosts().then(setPosts).catch(e => setError(e.message));
    }, []);

    const handleAddPost = async (post: any, error: unknown) => {
        if (post) {
            setError(null);
            setPosts(posts.concat([post]));
        } else if (error) {
            setError('Failed to create post');
        }
    };

    return (
        <div className="app-container">
            <h1>Blog App</h1>
            <NewPostForm onAddPost={handleAddPost}/>
            {error && <p style={{color: 'red'}}>{error}</p>}
            <PostList posts={posts}/>
        </div>
    );
}

export default App;
