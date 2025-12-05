import React, {useState} from 'react';

function NewPostForm(props: { onAddPost: (post: any, error: unknown) => void }) {
    const [title, setTitle] = useState<string>();
    const [content, setContent] = useState<string>();
    const [author, setAuthor] = useState<string>();

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const response = await fetch('http://localhost:3000/posts', {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({title, content, author})
        });
        if (!response.ok) {
            props.onAddPost(undefined, response.statusText);
        } else {
            const post = await response.json();
            props.onAddPost(post, undefined);
        }
        setTitle('');
        setContent('');
        setAuthor('');
    };

    return (
        <div className="new-post-form">
            <form onSubmit={handleSubmit}>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title"/>
                <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Author"/>
                <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Content"/>
                <button type="submit">Add Post</button>
            </form>
        </div>
    );
}

export default NewPostForm;
