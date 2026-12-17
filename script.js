// Array of blog posts
const blogs = [
    { title: "Blog Post 1", content: "This is the content of Blog Post 1." },
    { title: "Blog Post 2", content: "This is the content of Blog Post 2." },
    { title: "Blog Post 3", content: "This is the content of Blog Post 3." }
];

// Function to generate the blog list
function generateBlogList() {
    const blogList = document.getElementById("blog-list");
    blogList.innerHTML = ""; // Clear previous list

    blogs.forEach((blog, index) => {
        let li = document.createElement("li");
        let a = document.createElement("a");
        
        a.href = "#";  // Prevent page reload
        a.textContent = blog.title;
        a.onclick = () => showBlogContent(index); // Load content on click
        
        li.appendChild(a);
        blogList.appendChild(li);
    });
}

// Function to display the selected blog content
function showBlogContent(index) {
    document.getElementById("blog-title").textContent = blogs[index].title;
    document.getElementById("blog-text").textContent = blogs[index].content;

    document.getElementById("blog-list").style.display = "none"; // Hide list
    document.getElementById("blog-content").style.display = "block"; // Show content
}

// Function to go back to the blog list
function showBlogList() {
    document.getElementById("blog-list").style.display = "block"; // Show list
    document.getElementById("blog-content").style.display = "none"; // Hide content
}

// Run the function when the page loads
document.addEventListener("DOMContentLoaded", generateBlogList);
