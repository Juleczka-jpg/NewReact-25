import { useState, useEffect } from 'react';
import './index.css';

const PostsListExtended = () => {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Błąd podczas pobierania danych');
                }
                return response.json();
            })
            .then((data) => {
                setPosts(data);
                setIsLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setIsLoading(false);
            });
    }, []);

    if (isLoading) return <div className="loading">Ładowanie…</div>;
    if (error) return <div className="error">Wystąpił błąd: {error}</div>;

    return (
        <div className="posts container">
            <h2>Lista Postów</h2>
            <ul className="post-list">
                {posts.map((post) => (
                    <li className="post-item" key={post.id}>
                        <span className="post-title">{post.title}</span>
                        <p className="muted">{post.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PostsListExtended;