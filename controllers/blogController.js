const Blog = require('../models/Blog');

// Create a blog
exports.createBlog = async (req, res, next) => {
  try {
    const blog = new Blog(req.body);
    const savedBlog = await blog.save();
    res.status(201).json({ success: true, data: savedBlog });
  } catch (err) {
    next(err);
  }
};

// Get all blogs (with optional category filter)
exports.getAllBlogs = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) {
      filter.category = req.query.category;
    }
    const blogs = await Blog.find(filter);
    res.status(200).json({ success: true, data: blogs });
  } catch (err) {
    next(err);
  }
};

// Get a single blog by ID and increment views
exports.getBlogById = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    blog.views += 1;
    await blog.save();

    res.status(200).json({ success: true, data: blog });
  } catch (err) {
    next(err);
  }
};

// Update a blog
exports.updateBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    Object.assign(blog, req.body);
    await blog.save();
    res.status(200).json({ success: true, data: blog });
  } catch (err) {
    next(err);
  }
};

// Delete a blog
exports.deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    res.status(200).json({ success: true, message: "Blog deleted successfully" });
  } catch (err) {
    next(err);
  }
};
