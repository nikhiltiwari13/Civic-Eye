function validateComplaint({ title, description, location, category }) {
  const errors = [];
  const validCategories = ['Road', 'Garbage', 'Water', 'Electricity', 'Other'];

  // Title
  // Title
  if (!title || title.trim() === '') {
    errors.push('Title is required');
  } else if (!/[a-zA-Z]/.test(title)) {
    errors.push('Title must contain letters');
  } else if (title.trim().length < 5) {
    errors.push('Title must be at least 5 characters long');
  } else if (title.trim().length > 50) {
    errors.push('Title must not exceed 50 characters');
  }

  // Description
  if (!description || description.trim() === '') {
    errors.push('Description is required');
  } else if (description.trim().length < 10) {
    errors.push('Description must be at least 10 characters long');
  } else if (description.trim().length > 1000) {
    errors.push('Description must not exceed 1000 characters');
  } else if (!/[a-zA-Z]/.test(description)) {
    errors.push('Description must contain letters');
  }

  // Location
  if (!location || location.trim() === '') {
    errors.push('Location is required');
  } else if (location.trim().length < 5) {
    errors.push('Location must be at least 5 characters long');
  } else if (location.trim().length > 200) {
    errors.push('Location must not exceed 200 characters');
  } else if (!/[a-zA-Z]/.test(location)) {
    errors.push('Location must contain letters');
  }

  // Category
  if (!category || category.trim() === '') {
    errors.push('Category is required');
  } else if (!validCategories.includes(category)) {
    errors.push(`Category must be one of: ${validCategories.join(', ')}`);
  }

  return errors;
}

module.exports = validateComplaint;
