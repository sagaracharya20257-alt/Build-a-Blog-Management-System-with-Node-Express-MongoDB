const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    minlength: [5, "Title must be at least 5 characters"],
    maxlength: [100, "Title can't exceed 100 characters"]
  },
  content: {
    type: String,
    required: [true, "Content is required"],
    minlength: [20, "Content must be at least 20 characters"]
  },
  author: {
    type: String,
    required: [true, "Author is required"],
    match: [/^[A-Za-z\s]+$/, "Author name must contain only letters and spaces"]
  },
  category: {
    type: String,
    enum: ["tech", "lifestyle", "education", "travel"],
    default: "tech"
  },
  views: {
    type: Number,
    default: 0,
    min: 0
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  publishedAt: {
    type: Date,
    validate: {
      validator: function(value) {
        if (this.isPublished && !value) return false;
        return true;
      },
      message: "publishedAt is required if blog is published"
    }
  }
}, {
  timestamps: true,
  versionKey: false
});

module.exports = mongoose.model('Blog', blogSchema);
