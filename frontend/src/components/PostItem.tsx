import React, {useState} from 'react';

interface PostItemProps {
    post: any;
}

const PostItem: React.FC<PostItemProps> = ({post}) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <li className="post-item" onClick={() => setExpanded((e) => !e)} style={{cursor: 'pointer'}}>
            <strong>{post.title}</strong> by {post.author}
            {expanded && (
                <div style={{marginTop: 20}}>
                    {post.content}
                </div>
            )}
        </li>
    );
};

export default PostItem;
