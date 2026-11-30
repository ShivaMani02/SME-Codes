
import React, { useEffect, useState } from 'react';

const FetchAPI = () => {
    const [posts, setPosts] = useState([]);

    const url = "https://jsonplaceholder.typicode.com/posts";

    useEffect(() => {
        console.log("this block ran")
        fetch(url)
            .then(response => response.json())
            .then(data => {
                setPosts(data);
            })
            .catch(error => console.log(error));
    }, []);

    return (
        <div>
            {posts.map(post => (
                <p key={post.id}>{post.id}, {post.title}</p>
            ))}
        </div>
    );
};

export default FetchAPI;
