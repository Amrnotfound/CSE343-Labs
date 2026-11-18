import { useState } from "react";

function Comments() {
    const [comments, setComments] = useState([
        { id: 1, name: "Sara", text: "Great explanation of components!", likes: 5 },
        { id: 2, name: "Omar", text: "Props finally make sense to me.", likes: 2 },
    ]);
    const [text, setText] = useState("");

    function postComment() {
        if (text === "") return;
        setComments([...comments, { id: Date.now(), name: "You", text: text, likes: 0 }]);
        setText("");
    }

    function likeComment(id) {
        setComments(comments.map((c) => (c.id === id ? { ...c, likes: c.likes + 1 } : c)));
    }

    return (
        <section className="card">
            <h2>Comments ({comments.length})</h2>

            <div className="add-row">
                <input
                    placeholder="Write a comment..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button onClick={postComment}>Post</button>
            </div>

            <ul className="comments">
                {comments.map((c) => (
                    <li key={c.id} className="comment">
                        <div className="avatar">{c.name[0]}</div>
                        <div className="bubble">
                            <strong>{c.name}</strong>
                            <p>{c.text}</p>
                            <button className="like" onClick={() => likeComment(c.id)}>♥ {c.likes}</button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Comments;
