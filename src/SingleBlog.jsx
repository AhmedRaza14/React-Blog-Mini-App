import { useLocation,useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import './App.css'
const SingleBlog = () => {
  const navigate= useNavigate()
  const location = useLocation();
  const blog = location.state?.blog;

  if (!blog) {
    return <h2>No blog found</h2>;
  }

  return (
    <div className="single">
        <button
        className="back-button"
        onClick={() => navigate(-1)}
>
  <FaArrowLeft 
        style={{ cursor: "pointer", fontSize: "20px" }}
      /> Back
</button>
      <h1 className="single-head">{blog.title}</h1>
      <p>{blog.content}</p>
    </div>
  );
};

export default SingleBlog;