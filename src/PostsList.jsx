import { useState, useEffect } from 'react';
import './index.css';

const PostsList = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
            .then((response) => response.json())
            .then((data) => {
                setPosts(data);
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <div className="posts container">
            <h2>Lista Postów</h2>
            <ul className="post-list">
                {posts.map((post) => (
                    <li className="post-item" key={post.id}>
                        <span className="post-title">{post.title}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PostsList;