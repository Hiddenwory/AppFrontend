import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { initialHouseholds } from '../data/mockData';
import { useLang } from '../context/LanguageContext';
import { ArrowLeft, User, Phone, MapPin, Calendar, Clock } from 'lucide-react';

const HouseholdDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useLang();
    const [household, setHousehold] = useState(null);

    useEffect(() => {
        // In a real app, fetch by ID
        const found = initialHouseholds.find(h => h.id === parseInt(id));
        if (found) setHousehold(found);
    }, [id]);

    if (!household) return <div className="loading">Loading...</div>;

    return (
        <div className="detail-page animate-fade-in">
            <button onClick={() => navigate(-1)} className="back-btn">
                <ArrowLeft size={18} /> Back to List
            </button>

            <div className="detail-header glass-panel">
                <div className="header-info">
                    <h1>{household.ownerName}</h1>
                    <div className="badges">
                        <span className="badge primary">ID: {household.id}</span>
                        <span className="badge info">{household.members.length} {t('members')}</span>
                    </div>
                </div>
                <div className="header-meta">
                    <p><MapPin size={16} /> {household.address}</p>
                    <p><Phone size={16} /> {household.contact}</p>
                    <p><Calendar size={16} /> {t('joinedDate')}: {new Date(household.joinedDate).toLocaleDateString('vi-VN')}</p>
                </div>
            </div>

            <div className="detail-grid">
                <div className="left-col">
                    <h3>{t('members')}</h3>
                    <div className="members-list">
                        {household.members.map((member, idx) => (
                            <div key={idx} className="glass-panel member-card">
                                <div className="member-avatar">
                                    <User size={24} />
                                </div>
                                <div className="member-info">
                                    <h4>{member.name}</h4>
                                    <p className="sub-text">{member.gender} • {member.age} years old</p>
                                    <div className="tags">
                                        <span className="tag">{member.job}</span>
                                        <span className="tag">{member.residenceStatus}</span>
                                        <span className="tag">{member.maritalStatus}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="right-col">
                    <h3>{t('history')}</h3>
                    <div className="glass-panel history-panel">
                        <div className="history-item">
                            <Clock size={16} className="text-muted" />
                            <div>
                                <p className="history-action">Created Household</p>
                                <p className="history-date">{new Date(household.joinedDate).toLocaleDateString()}</p>
                            </div>
                        </div>
                        {/* Mock history */}
                        <div className="history-item">
                            <Clock size={16} className="text-muted" />
                            <div>
                                <p className="history-action">Updated Contact Info</p>
                                <p className="history-date">2 weeks ago</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .detail-page {
            max-width: 1000px;
            margin: 0 auto;
        }
        .back-btn {
            background: none;
            border: none;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            cursor: pointer;
            margin-bottom: 1rem;
            color: var(--color-text-muted);
            font-weight: 500;
        }
        .back-btn:hover { color: var(--color-primary); }

        .detail-header {
            padding: 2rem;
            margin-bottom: 2rem;
            display: flex;
            justify-content: space-between;
            align-items: start;
        }
        
        .badges {
            display: flex;
            gap: 0.5rem;
            margin-top: 0.5rem;
        }
        
        .badge {
            padding: 0.25rem 0.75rem;
            border-radius: 1rem;
            font-size: 0.85rem;
            font-weight: 600;
            color: white;
        }
        .badge.primary { background: var(--color-primary); }
        .badge.info { background: #3b82f6; }

        .header-meta p {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 0.5rem;
            color: var(--color-text-main);
        }

        .detail-grid {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 2rem;
        }

        .members-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .member-card {
            padding: 1rem;
            display: flex;
            gap: 1rem;
            align-items: center;
        }

        .member-avatar {
            width: 48px;
            height: 48px;
            background: rgba(0,0,0,0.05);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--color-text-muted);
        }

        .member-info h4 { margin: 0; }
        .sub-text { font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 0.5rem; }
        
        .tags { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .tag {
            background: rgba(255,255,255,0.6);
            border: 1px solid rgba(0,0,0,0.1);
            padding: 0.1rem 0.5rem;
            border-radius: 4px;
            font-size: 0.75rem;
        }

        .history-panel {
            padding: 1.5rem;
        }
        
        .history-item {
            display: flex;
            gap: 1rem;
            padding-bottom: 1rem;
            margin-bottom: 1rem;
            border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .history-item:last-child { border: none; margin: 0; padding: 0; }
        
        .history-action { font-weight: 500; font-size: 0.95rem; }
        .history-date { font-size: 0.8rem; color: var(--color-text-muted); }
      `}</style>
        </div>
    );
};

export default HouseholdDetailPage;
