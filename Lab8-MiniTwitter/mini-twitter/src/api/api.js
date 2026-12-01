const API_URL = "http://localhost:3000";

export const getAllPosts = async () => {
  try {
    const response = await fetch(`${API_URL}/posts`);
    if (!response.ok) {
      throw new Error(`Failed to fetch posts: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("getAllPosts error:", error);
    return [];
  }
};

export const getPostDetails = async (postId) => {
  try {
    const [postRes, commentsRes] = await Promise.all([
      fetch(`${API_URL}/posts/${postId}`),
      fetch(`${API_URL}/posts/${postId}/comments`),
    ]);

    if (!postRes.ok) {
      throw new Error(`Failed to fetch post ${postId}: ${postRes.status}`);
    }
    if (!commentsRes.ok) {
      throw new Error(`Failed to fetch comments for post ${postId}: ${commentsRes.status}`);
    }

    const postData = await postRes.json();
    const commentsData = await commentsRes.json();

    return { post: postData, comments: commentsData };
  } catch (error) {
    console.error("getPostDetails error:", error);
    return { post: null, comments: [] };
  }
};

export const createNewPost = async (newPostData) => {
  try {
    const response = await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPostData),
    });

    if (!response.ok) {
      throw new Error(`Failed to create post: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("createNewPost error:", error);
    return null;
  }
};

export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await fetch(`${API_URL}/posts/${postId}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newCommentData),
    });

    if (!response.ok) {
      throw new Error(`Failed to create comment: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("createNewComment error:", error);
    return null;
  }
};

export const deletePost = async (postId) => {
  try {
    const response = await fetch(`${API_URL}/posts/${postId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Failed to delete post ${postId}: ${response.status}`);
    }

    // 204 No Content: the server sends no body, so there is no JSON to read
    return true;
  } catch (error) {
    console.error("deletePost error:", error);
    return false;
  }
};
