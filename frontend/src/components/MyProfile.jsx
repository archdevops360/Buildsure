import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  Calendar, 
  ShieldCheck, 
  Camera, 
  Save, 
  CheckCircle2, 
  KeyRound, 
  Heart,
  Building,
  BadgeCheck
} from 'lucide-react';
import './MyProfile.css';

export default function MyProfile() {
  const [profile, setProfile] = useState({
    id: 'EMP-001',
    name: 'Amit Deshmukh',
    email: 'amit.deshmukh@buildsure.com',
    phone: '+91 98765 12345',
    altPhone: '+91 98765 99901',
    dob: '1990-04-12',
    gender: 'Male',
    department: 'Engineering',
    designation: 'Site Engineer',
    salary: '₹95,000 / month',
    bloodGroup: 'O+',
    address: 'Flat 302, Sai Heights, Kothrud, Pune',
    joinDate: '15 Mar 2022',
    status: 'Full-time',
    emergencyContactName: 'Suresh Deshmukh',
    emergencyContactRelation: 'Father',
    emergencyContactPhone: '+91 98220 11223',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('personal'); // 'personal' | 'work' | 'security'

  const handleChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
    }, 4000);
  };

  return (
    <div className="my-profile-wrapper">
      {/* Page Header */}
      <div className="profile-page-header">
        <div>
          <div className="profile-breadcrumb">
            <span>Dashboard</span>
            <span className="breadcrumb-divider">/</span>
            <span className="breadcrumb-active">My Profile</span>
          </div>
          <h1 className="profile-page-title">My Profile & Account Settings</h1>
        </div>

        <div className="header-meta-chip">
          <BadgeCheck size={16} color="#00A389" />
          <span>Verified Employee Account</span>
        </div>
      </div>

      {/* Top Profile Hero Card */}
      <div className="profile-hero-card">
        <div className="profile-hero-banner"></div>
        <div className="profile-hero-body">
          <div className="profile-avatar-container">
            <img 
              src={profile.avatar} 
              alt={profile.name} 
              className="profile-avatar-img"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=00A389&color=fff&size=128`;
              }}
            />
            <label className="avatar-edit-badge" title="Change Avatar URL">
              <Camera size={14} color="#FFFFFF" />
              <input 
                type="text" 
                style={{ display: 'none' }}
                onClick={() => {
                  const url = prompt('Enter image URL for avatar:', profile.avatar);
                  if (url) handleChange('avatar', url);
                }}
              />
            </label>
          </div>

          <div className="profile-hero-details">
            <div className="profile-hero-name-row">
              <h2>{profile.name}</h2>
              <span className="status-pill status-active">{profile.status}</span>
            </div>
            <p className="profile-hero-sub">
              <Briefcase size={14} /> {profile.designation} &bull; <Building size={14} /> {profile.department} &bull; ID: <strong>{profile.id}</strong>
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="profile-tabs-bar">
          <button 
            className={`profile-tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
            onClick={() => setActiveTab('personal')}
          >
            <User size={15} /> Personal Details
          </button>
          <button 
            className={`profile-tab-btn ${activeTab === 'work' ? 'active' : ''}`}
            onClick={() => setActiveTab('work')}
          >
            <Briefcase size={15} /> Employment Info
          </button>
          <button 
            className={`profile-tab-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <ShieldCheck size={15} /> Password & Security
          </button>
        </div>
      </div>

      {/* Toast Alert */}
      {savedSuccess && (
        <div className="profile-toast-success">
          <CheckCircle2 size={20} color="#10B981" />
          <span>Profile details updated successfully! Your account records are up to date.</span>
        </div>
      )}

      {/* Main Form Content */}
      <form onSubmit={handleSave} className="profile-form-card">
        {activeTab === 'personal' && (
          <div className="form-section">
            <div className="section-title-group">
              <h3>Personal & Contact Information</h3>
              <p>Update your personal details, contact phone numbers, and address</p>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label><User size={14} /> Full Name</label>
                <input 
                  type="text" 
                  value={profile.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="profile-input"
                  required
                />
              </div>

              <div className="form-group">
                <label><Mail size={14} /> Official Email</label>
                <input 
                  type="email" 
                  value={profile.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="profile-input"
                  required
                />
              </div>

              <div className="form-group">
                <label><Phone size={14} /> Primary Phone</label>
                <input 
                  type="tel" 
                  value={profile.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="profile-input"
                  required
                />
              </div>

              <div className="form-group">
                <label><Phone size={14} /> Alternate Phone</label>
                <input 
                  type="tel" 
                  value={profile.altPhone}
                  onChange={(e) => handleChange('altPhone', e.target.value)}
                  className="profile-input"
                />
              </div>

              <div className="form-group">
                <label><Calendar size={14} /> Date of Birth</label>
                <input 
                  type="date" 
                  value={profile.dob}
                  onChange={(e) => handleChange('dob', e.target.value)}
                  className="profile-input"
                />
              </div>

              <div className="form-group">
                <label><User size={14} /> Gender</label>
                <select 
                  value={profile.gender}
                  onChange={(e) => handleChange('gender', e.target.value)}
                  className="profile-select"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label><Heart size={14} /> Blood Group</label>
                <select 
                  value={profile.bloodGroup}
                  onChange={(e) => handleChange('bloodGroup', e.target.value)}
                  className="profile-select"
                >
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label><MapPin size={14} /> Residential Address</label>
                <textarea 
                  rows={3}
                  value={profile.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  className="profile-textarea"
                />
              </div>
            </div>

            <div className="section-divider"></div>

            <div className="section-title-group">
              <h3>Emergency Contact Details</h3>
              <p>Person to contact in case of urgent medical or site emergency</p>
            </div>

            <div className="form-grid-3">
              <div className="form-group">
                <label>Contact Person Name</label>
                <input 
                  type="text" 
                  value={profile.emergencyContactName}
                  onChange={(e) => handleChange('emergencyContactName', e.target.value)}
                  className="profile-input"
                />
              </div>

              <div className="form-group">
                <label>Relationship</label>
                <input 
                  type="text" 
                  value={profile.emergencyContactRelation}
                  onChange={(e) => handleChange('emergencyContactRelation', e.target.value)}
                  className="profile-input"
                />
              </div>

              <div className="form-group">
                <label>Emergency Phone</label>
                <input 
                  type="tel" 
                  value={profile.emergencyContactPhone}
                  onChange={(e) => handleChange('emergencyContactPhone', e.target.value)}
                  className="profile-input"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'work' && (
          <div className="form-section">
            <div className="section-title-group">
              <h3>Employment & Role Information</h3>
              <p>Official organization records and designation credentials</p>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label><Briefcase size={14} /> Employee ID</label>
                <input 
                  type="text" 
                  value={profile.id}
                  disabled
                  className="profile-input read-only"
                />
              </div>

              <div className="form-group">
                <label><Building size={14} /> Department</label>
                <input 
                  type="text" 
                  value={profile.department}
                  disabled
                  className="profile-input read-only"
                />
              </div>

              <div className="form-group">
                <label><Briefcase size={14} /> Designation</label>
                <input 
                  type="text" 
                  value={profile.designation}
                  disabled
                  className="profile-input read-only"
                />
              </div>

              <div className="form-group">
                <label><Calendar size={14} /> Date of Joining</label>
                <input 
                  type="text" 
                  value={profile.joinDate}
                  disabled
                  className="profile-input read-only"
                />
              </div>

              <div className="form-group">
                <label>Employment Status</label>
                <input 
                  type="text" 
                  value={profile.status}
                  disabled
                  className="profile-input read-only"
                />
              </div>

              <div className="form-group">
                <label>Base Compensation</label>
                <input 
                  type="text" 
                  value={profile.salary}
                  disabled
                  className="profile-input read-only"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="form-section">
            <div className="section-title-group">
              <h3>Security & Password Management</h3>
              <p>Update your account login credentials to keep your portal secure</p>
            </div>

            <div className="form-grid-1 max-w-lg">
              <div className="form-group">
                <label><KeyRound size={14} /> Current Password</label>
                <input 
                  type="password" 
                  placeholder="Enter current password"
                  value={profile.currentPassword}
                  onChange={(e) => handleChange('currentPassword', e.target.value)}
                  className="profile-input"
                />
              </div>

              <div className="form-group">
                <label><KeyRound size={14} /> New Password</label>
                <input 
                  type="password" 
                  placeholder="Enter new password (min. 8 chars)"
                  value={profile.newPassword}
                  onChange={(e) => handleChange('newPassword', e.target.value)}
                  className="profile-input"
                />
              </div>

              <div className="form-group">
                <label><KeyRound size={14} /> Confirm New Password</label>
                <input 
                  type="password" 
                  placeholder="Confirm new password"
                  value={profile.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  className="profile-input"
                />
              </div>
            </div>
          </div>
        )}

        {/* Footer Actions Bar */}
        <div className="profile-form-footer">
          <button type="submit" className="btn-save-profile">
            <Save size={16} /> Save Profile Changes
          </button>
        </div>
      </form>
    </div>
  );
}
