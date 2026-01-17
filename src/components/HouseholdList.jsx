import React, { useState } from 'react';
import { Search, Filter, Trash2, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HouseholdList = ({ households, onEdit, onDelete }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState({
    search: '',
    job: '',
    maritalStatus: '',
    minAge: '',
    maxAge: ''
  });

  const [showFilters, setShowFilters] = useState(false);

  // Advanced Filtering Logic
  const filteredData = households.filter(h => {
    const searchTerm = filter.search.toLowerCase();

    // Basic Search (Owner/Address)
    const matchesBasic =
      h.ownerName.toLowerCase().includes(searchTerm) ||
      h.address.toLowerCase().includes(searchTerm);

    if (!matchesBasic) return false;

    // Advanced Member Filters
    const members = h.members || [];

    // Job Filter
    if (filter.job && !members.some(m => m.job?.toLowerCase().includes(filter.job.toLowerCase()))) {
      return false;
    }

    // Marital Status Filter
    if (filter.maritalStatus && !members.some(m => m.maritalStatus === filter.maritalStatus)) {
      return false;
    }

    // Age Range Filter
    if (filter.minAge || filter.maxAge) {
      const min = parseInt(filter.minAge) || 0;
      const max = parseInt(filter.maxAge) || 120;
      if (!members.some(m => m.age >= min && m.age <= max)) {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="list-container animate-fade-in">
      {/* Controls Bar */}
      <div className="glass-panel controls-bar">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search owners or addresses..."
            value={filter.search}
            onChange={e => setFilter({ ...filter, search: e.target.value })}
            className="input-field no-border"
          />
        </div>

        <button
          className={`btn ${showFilters ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={18} /> Filters
        </button>
      </div>

      {/* Advanced Filters Panel */}
      {showFilters && (
        <div className="glass-panel filter-panel animate-fade-in">
          <div className="filter-group">
            <label>Profession</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Engineer"
              value={filter.job}
              onChange={e => setFilter({ ...filter, job: e.target.value })}
            />
          </div>
          <div className="filter-group">
            <label>Marital Status</label>
            <select
              className="input-field"
              value={filter.maritalStatus}
              onChange={e => setFilter({ ...filter, maritalStatus: e.target.value })}
            >
              <option value="">All</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Age Range</label>
            <div className="age-inputs">
              <input
                type="number"
                className="input-field"
                placeholder="Min"
                value={filter.minAge}
                onChange={e => setFilter({ ...filter, minAge: e.target.value })}
              />
              <span>-</span>
              <input
                type="number"
                className="input-field"
                placeholder="Max"
                value={filter.maxAge}
                onChange={e => setFilter({ ...filter, maxAge: e.target.value })}
              />
            </div>
          </div>
        </div>
      )}

      {/* Table View */}
      <div className="glass-panel table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Owner Name</th>
              <th>Address</th>
              <th>Members</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map(item => (
              <tr
                key={item.id}
                onClick={() => navigate(`/households/${item.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <td className="font-medium">{item.ownerName}</td>
                <td>{item.address}</td>
                <td>
                  <span className="badge">{item.members?.length || 0}</span>
                </td>
                <td>{item.contact}</td>
                <td>
                  <div className="action-buttons" onClick={(e) => e.stopPropagation()}>
                    <button className="icon-btn edit" onClick={() => onEdit(item)}>
                      <Edit size={16} />
                    </button>
                    <button className="icon-btn delete" onClick={() => onDelete(item.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-state">
                  No households found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <style>{`
        .controls-bar {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          margin-bottom: 1rem;
        }
        
        .search-box {
          flex: 1;
          display: flex;
          align-items: center;
          background: rgba(255,255,255,0.5);
          border-radius: 8px;
          padding: 0 0.8rem;
        }
        
        .search-icon { color: var(--color-text-muted); }
        
        .no-border {
          border: none;
          background: transparent;
          box-shadow: none;
        }
        
        .filter-panel {
          padding: 1.5rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 1rem;
          background: rgba(255, 255, 255, 0.9);
        }
        
        .age-inputs {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .table-container {
          overflow-x: auto;
          padding: 0;
        }
        
        .data-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .data-table th {
          text-align: left;
          padding: 1rem 1.5rem;
          color: var(--color-text-muted);
          font-weight: 600;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        
        .data-table td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        
        .data-table tr:hover {
          background: rgba(255,255,255,0.4);
        }
        
        .font-medium { font-weight: 600; }
        
        .badge {
          background: var(--color-bg-start);
          padding: 0.25rem 0.6rem;
          border-radius: 1rem;
          font-size: 0.85rem;
        }
        
        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }
        
        .icon-btn {
          border: none;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .icon-btn.edit { color: #3b82f6; background: rgba(59, 130, 246, 0.1); }
        .icon-btn.edit:hover { background: rgba(59, 130, 246, 0.2); }
        
        .icon-btn.delete { color: #ef4444; background: rgba(239, 68, 68, 0.1); }
        .icon-btn.delete:hover { background: rgba(239, 68, 68, 0.2); }
        
        .empty-state {
          text-align: center;
          padding: 3rem;
          color: var(--color-text-muted);
        }
      `}</style>
    </div>
  );
};

export default HouseholdList;
