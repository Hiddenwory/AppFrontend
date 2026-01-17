import React, { useState } from 'react';
import { initialHouseholds } from '../data/mockData';
import { FileText, Filter, Search } from 'lucide-react';

const ResidencePage = () => {
    const [filterType, setFilterType] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    // 1. Flatten all members into a single list
    const allMembers = initialHouseholds.flatMap(household =>
        (household.members || []).map(member => ({
            ...member,
            householdId: household.id,
            address: household.address,
            ownerName: household.ownerName
        }))
    );

    // 2. Filter Logic
    const filteredMembers = allMembers.filter(member => {
        // Type Filter
        const typeMatch = filterType === 'All' || member.residenceStatus === filterType;

        // Search Filter
        const searchLower = searchTerm.toLowerCase();
        const searchMatch =
            member.name.toLowerCase().includes(searchLower) ||
            member.address.toLowerCase().includes(searchLower);

        return typeMatch && searchMatch;
    });

    return (
        <div className="residence-page animate-fade-in">
            <header className="page-header">
                <h1>Residence Management</h1>
                <p>Quản lý Hộ khẩu & Tạm trú</p>
            </header>

            {/* Controls */}
            <div className="glass-panel controls-bar">
                <div className="search-box">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search residents..."
                        className="input-field no-border"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-tabs">
                    {['All', 'Thường trú', 'Tạm trú', 'Tạm vắng'].map(type => (
                        <button
                            key={type}
                            className={`tab-btn ${filterType === type ? 'active' : ''}`}
                            onClick={() => setFilterType(type)}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-row">
                <div className="glass-panel stat-card small">
                    <h3>Thường trú</h3>
                    <p className="value">
                        {allMembers.filter(m => m.residenceStatus === 'Thường trú').length}
                    </p>
                </div>
                <div className="glass-panel stat-card small">
                    <h3>Tạm trú</h3>
                    <p className="value">
                        {allMembers.filter(m => m.residenceStatus === 'Tạm trú').length}
                    </p>
                </div>
                <div className="glass-panel stat-card small">
                    <h3>Tạm vắng</h3>
                    <p className="value">
                        {allMembers.filter(m => m.residenceStatus === 'Tạm vắng').length}
                    </p>
                </div>
            </div>

            {/* Table */}
            <div className="glass-panel table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Full Name</th>
                            <th>Date of Birth / Age</th>
                            <th>Gender</th>
                            <th>Address</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMembers.map((member, index) => (
                            <tr key={`${member.householdId}-${index}`}>
                                <td className="font-medium">{member.name}</td>
                                <td>{member.age} years old</td>
                                <td>{member.gender}</td>
                                <td>{member.address}</td>
                                <td>
                                    <span className={`status-badge ${member.residenceStatus === 'Thường trú' ? 'success' : 'warning'}`}>
                                        {member.residenceStatus}
                                    </span>
                                </td>
                                <td>
                                    <button className="btn-link">View Details</button>
                                </td>
                            </tr>
                        ))}
                        {filteredMembers.length === 0 && (
                            <tr>
                                <td colSpan="6" className="empty-state">No records found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <style>{`
        /* Controls Layout */
        .controls-bar {
          display: flex;
          justify-content: space-between;
          padding: 1.5rem;
          margin-bottom: 2rem;
          align-items: center;
          gap: 2rem;
        }

        .search-box {
          background: rgba(255,255,255,0.8);
          padding: 0 1rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          width: 340px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.03);
          border: 1px solid rgba(255,255,255,0.5);
        }

        .no-border {
          border: none;
          background: transparent;
          box-shadow: none;
        }

        /* Tabs - Separated Style */
        .filter-tabs {
            display: flex;
            gap: 1rem;
            /* No background container for separated look */
            background: transparent; 
            padding: 0;
        }

        .tab-btn {
          border: none;
          background: rgba(255,255,255,0.4);
          padding: 0.6rem 1.2rem;
          border-radius: 12px;
          cursor: pointer;
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--color-text-muted);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid transparent;
        }

        .tab-btn:hover {
            background: rgba(255,255,255,0.7);
            transform: translateY(-1px);
        }

        .tab-btn.active {
          background: white;
          color: var(--color-primary);
          box-shadow: 0 4px 12px rgba(var(--primary-hue), 100%, 80%, 0.2);
          border-color: rgba(0,0,0,0.05);
          font-weight: 600;
        }

        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card.small {
          padding: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(255,255,255,0.6);
          border: 1px solid rgba(255,255,255,0.8);
        }
        
        .stat-card.small h3 { font-size: 1rem; margin: 0; color: var(--color-text-muted); }
        .stat-card.small .value { font-size: 2rem; margin: 0; font-weight: 700; color: var(--color-text-main); }

        .status-badge {
          padding: 0.35rem 1rem;
          border-radius: 2rem;
          font-size: 0.8rem;
          font-weight: 600;
          display: inline-block;
          letter-spacing: 0.02em;
        }
        
        .status-badge.success { background: #d1fae5; color: #065f46; border: 1px solid #a7f3d0; }
        .status-badge.warning { background: #fffbeb; color: #92400e; border: 1px solid #fde68a; }

        .btn-link {
          background: white;
          border: 1px solid rgba(0,0,0,0.1);
          color: var(--color-primary);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 500;
          transition: all 0.2s;
        }
        .btn-link:hover {
            background: var(--color-primary);
            color: white;
            border-color: var(--color-primary);
        }
        
        .empty-state {
          text-align: center;
          padding: 3rem;
          color: var(--color-text-muted);
        }

        /* Separated Table Rows Layout */
        .table-container {
            background: transparent !important;
            box-shadow: none !important;
            border: none !important;
        }

        .data-table {
            width: 100%;
            border-collapse: separate; /* Key for spacing */
            border-spacing: 0 0.8rem; /* Vertical spacing between rows */
        }

        .data-table thead th {
            padding: 1rem 1.5rem;
            color: var(--color-text-muted);
            font-weight: 600;
            text-transform: uppercase;
            font-size: 0.8rem;
            letter-spacing: 0.05em;
            border-bottom: none;
        }

        .data-table tbody tr {
            background: white;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.02);
            transition: transform 0.2s;
        }
        
        .data-table tbody tr:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);
            background: white; /* Override default hover */
        }

        .data-table td {
            padding: 1.2rem 1.5rem;
            border: none;
            background: transparent; 
        }

        /* Rounded corners for rows */
        .data-table td:first-child { border-top-left-radius: 12px; border-bottom-left-radius: 12px; }
        .data-table td:last-child { border-top-right-radius: 12px; border-bottom-right-radius: 12px; }
      `}</style>
        </div>
    );
};

export default ResidencePage;
