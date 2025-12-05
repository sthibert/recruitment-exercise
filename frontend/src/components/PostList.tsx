import React from 'react';
import PostItem from './PostItem';

function PostList(props: any) {
    if (props.posts && props.posts.length > 0) {
        document.title = `There are ${props.posts.length} blog posts!`;
    }
    return (
        <div className="post-list">
            <ul>
                {props.posts.map((post: any) => (
                    <PostItem post={post}/>
                ))}
            </ul>
        </div>
    );
}

export default PostList;
