const Post = async (url, user) => {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({user}),
        });

        let data;
        try {
            data = await response.json();
        } catch (jsonError) {
            console.error("Invalid JSON response:", jsonError);
            return { success: false, message: "Invalid server response. Please try again." };
        }
        
        return data;
    } catch (error) {
        console.error("POST Request Error:", error.message);
        return { success: false, message: error.message };
    }
};

export default Post;
