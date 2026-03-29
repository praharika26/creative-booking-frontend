import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRequest } from '../services/api';

const CreateRequest = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    clubName: '',
    requestType: '',
    description: '',
    deadline: '',
    status: 'Pending'
  });
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      setError(null);
      await createRequest(formData);
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Failed to create the request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <div className="page-header">
        <h2>Create New Request</h2>
        <p>Fill out the details below to submit a new creative request</p>
      </div>

      {error && <div className="error-box">{error}</div>}

      <form onSubmit={handleSubmit} className="modern-form">
        <div className="form-group">
          <label htmlFor="clubName">Club Name</label>
          <input
            type="text"
            id="clubName"
            name="clubName"
            value={formData.clubName}
            onChange={handleChange}
            required
            placeholder="e.g. Photography Club"
          />
        </div>

        <div className="form-group">
          <label htmlFor="requestType">Request Type</label>
          <input
            type="text"
            id="requestType"
            name="requestType"
            value={formData.requestType}
            onChange={handleChange}
            required
            placeholder="e.g. Poster Design, Video Edit"
          />
        </div>

        <div className="form-group">
          <label htmlFor="deadline">Deadline</label>
          <input
            type="date"
            id="deadline"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Detailed description of the creative requirements..."
            rows="4"
          />
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/')} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateRequest;
