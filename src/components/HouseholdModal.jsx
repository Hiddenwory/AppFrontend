import React, { useState, useEffect } from 'react';

const HouseholdModal = ({ isOpen, onClose, onSave, initialData }) => {
    const [formData, setFormData] = useState({
        ownerName: '',
        address: '',
        members: 1,
        contact: ''
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                ownerName: '',
                address: '',
                members: 1,
                contact: ''
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="glass-panel modal-content animate-fade-in">
                <div className="modal-header">
                    <h2>{initialData ? 'Edit Household' : 'Add New Household'}</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Owner Name</label>
                        <input
                            className="input-field"
                            type="text"
                            required
                            value={formData.ownerName}
                            onChange={e => setFormData({ ...formData, ownerName: e.target.value })}
                            placeholder="e.g. Nguyen Van A"
                        />
                    </div>

                    <div className="form-group">
                        <label>Address</label>
                        <input
                            className="input-field"
                            type="text"
                            required
                            value={formData.address}
                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                            placeholder="House number, Street, Ward..."
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Members</label>
                            <input
                                className="input-field"
                                type="number"
                                min="1"
                                required
                                value={formData.members}
                                onChange={e => setFormData({ ...formData, members: parseInt(e.target.value) })}
                            />
                        </div>

                        <div className="form-group">
                            <label>Contact Phone</label>
                            <input
                                className="input-field"
                                type="tel"
                                required
                                value={formData.contact}
                                onChange={e => setFormData({ ...formData, contact: e.target.value })}
                                placeholder="09..."
                            />
                        </div>
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            {initialData ? 'Save Changes' : 'Add Household'}
                        </button>
                    </div>
                </form>
            </div>

            <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }
        
        .modal-content {
          background: white; /* Fallback */
          background: rgba(255, 255, 255, 0.95);
          width: 100%;
          max-width: 500px;
          padding: 2rem;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        
        .modal-header h2 {
          color: var(--color-primary);
          margin: 0;
        }
        
        .close-btn {
          background: none;
          border: none;
          font-size: 2rem;
          cursor: pointer;
          color: var(--color-text-muted);
          line-height: 1;
        }
        
        .form-group {
          margin-bottom: 1.5rem;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: var(--color-text-main);
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
        }
      `}</style>
        </div>
    );
};

export default HouseholdModal;
