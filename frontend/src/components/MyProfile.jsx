import React, { useState, useRef } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Lock, 
  Save, 
  CheckCircle2, 
  Heart,
  Building,
  BadgeAlert,
  Pencil,
  Trash2,
  Upload,
  Globe,
  X
} from 'lucide-react';
import './MyProfile.css';

export default function MyProfile() {
  const fileInputRef = useRef(null);
  
  const [isEditing, setIsEditing] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);
  
  const [profile, setProfile] = useState({
    id: 'AE013',
    name: 'Prathamesh Pradip Alwale',
    email: 'prathamesh.alwale28@gmail.com',
    phoneCode: '+91',
    phone: '8767227125',
    gender: 'Male',
    bloodGroup: 'B+',
    dob: '2004-04-28',
    city: 'Nashik',
    address: 'Flat no 03 Khare Sadan, Pooja Co. Operative Housing Society, Umamaheshwar lane, Ravivar Peth, Nashik-422001.',
    instagram: 'https://instagram.com/username',
    youtube: 'https://youtube.com/@channel',
    portfolio: 'https://yourwebsite.com',
    linkedin: 'https://linkedin.com/in/username',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setProfile((prev) => ({ ...prev, avatar: uploadEvent.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setProfile((prev) => ({ ...prev, avatar: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
    }, 4000);
  };

  const handleCancel = () => {
    setSavedSuccess(false);
  };

  return (
    <div className="my-profile-container">
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        style={{ display: 'none' }} 
      />

      {/* Header Bar */}
      <div className="profile-header-row">
        <div className="profile-header-title-group">
          <div className="profile-header-icon-badge">
            <User size={20} color="#FFFFFF" />
          </div>
          <div>
            <h1 className="profile-header-title">My Profile</h1>
            <p className="profile-header-subtitle">Manage your personal information</p>
          </div>
        </div>

        <button 
          type="button" 
          className="btn-edit-profile"
          onClick={() => setIsEditing(!isEditing)}
        >
          <Pencil size={14} /> Edit Profile
        </button>
      </div>

      {savedSuccess && (
        <div className="profile-toast-success">
          <CheckCircle2 size={20} color="#10B981" />
          <span>Profile updated successfully!</span>
        </div>
      )}

      {/* Main Profile Content Card */}
      <form onSubmit={handleSave} className="profile-card">
        
        {/* Profile Photo Section */}
        <div className="profile-section">
          <div className="section-label">
            <User size={15} className="label-icon" /> Profile Photo
          </div>
          
          <div className="photo-upload-row">
            {/* Avatar Circle Container */}
            <div 
              className="photo-avatar-box" 
              onClick={handleImageClick}
              title="Click to upload profile photo"
            >
              {profile.avatar ? (
                <img 
                  src={profile.avatar} 
                  alt={profile.name} 
                  className="photo-avatar-img" 
                />
              ) : (
                <div className="photo-avatar-placeholder">
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="currentColor" 
                    className="person-svg-icon"
                  >
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                  </svg>
                </div>
              )}
              <div className="photo-avatar-overlay">
                <Upload size={18} color="#FFFFFF" />
              </div>
            </div>

            {/* Photo Action Buttons */}
            <div className="photo-actions-group">
              <div className="photo-buttons-row">
                <button 
                  type="button" 
                  className="btn-choose-photo" 
                  onClick={handleImageClick}
                >
                  <User size={14} /> Choose Photo
                </button>
                <button 
                  type="button" 
                  className="btn-remove-photo" 
                  onClick={handleRemovePhoto}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
              <span className="photo-hint-text">Recommended: Square image, max 2MB</span>
            </div>
          </div>
        </div>

        {/* Profile Info Form Grid */}
        <div className="profile-form-grid">
          
          {/* Employee ID */}
          <div className="form-field-group">
            <label className="field-label">
              <BadgeAlert size={14} className="field-icon" /> Employee ID
            </label>
            <input 
              type="text" 
              value={profile.id}
              onChange={(e) => handleChange('id', e.target.value)}
              className="profile-field-input"
            />
          </div>

          {/* Full Name */}
          <div className="form-field-group">
            <label className="field-label">
              <User size={14} className="field-icon" /> Full Name
            </label>
            <input 
              type="text" 
              value={profile.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="profile-field-input"
            />
          </div>

          {/* Email */}
          <div className="form-field-group">
            <label className="field-label">
              <Mail size={14} className="field-icon" /> Email
            </label>
            <input 
              type="email" 
              value={profile.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="profile-field-input"
            />
          </div>

          {/* Mobile Number */}
          <div className="form-field-group">
            <label className="field-label">
              <Phone size={14} className="field-icon" /> Mobile Number
            </label>
            <div className="phone-input-wrapper">
              <span className="phone-prefix">{profile.phoneCode}</span>
              <input 
                type="tel" 
                value={profile.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="profile-field-input phone-input"
              />
            </div>
          </div>

          {/* Gender */}
          <div className="form-field-group">
            <label className="field-label">
              <User size={14} className="field-icon" /> Gender
            </label>
            <select 
              value={profile.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
              className="profile-field-select"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Blood Group */}
          <div className="form-field-group">
            <label className="field-label">
              <Heart size={14} className="field-icon" /> Blood Group
            </label>
            <select 
              value={profile.bloodGroup}
              onChange={(e) => handleChange('bloodGroup', e.target.value)}
              className="profile-field-select"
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

          {/* Date of Birth */}
          <div className="form-field-group">
            <label className="field-label">
              <Calendar size={14} className="field-icon" /> Date of Birth
            </label>
            <input 
              type="date" 
              value={profile.dob}
              onChange={(e) => handleChange('dob', e.target.value)}
              className="profile-field-input"
            />
          </div>

          {/* City */}
          <div className="form-field-group">
            <label className="field-label">
              <Building size={14} className="field-icon" /> City
            </label>
            <input 
              type="text" 
              value={profile.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className="profile-field-input"
            />
          </div>

          {/* Address - Spans full width */}
          <div className="form-field-group full-span">
            <label className="field-label">
              <MapPin size={14} className="field-icon" /> Address
            </label>
            <textarea 
              rows={2}
              value={profile.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="profile-field-textarea"
            />
          </div>

          {/* Instagram */}
          <div className="form-field-group">
            <label className="field-label">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="field-icon">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              Instagram
            </label>
            <input 
              type="text" 
              value={profile.instagram}
              onChange={(e) => handleChange('instagram', e.target.value)}
              className="profile-field-input"
            />
          </div>

          {/* YouTube */}
          <div className="form-field-group">
            <label className="field-label">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="field-icon">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
              YouTube
            </label>
            <input 
              type="text" 
              value={profile.youtube}
              onChange={(e) => handleChange('youtube', e.target.value)}
              className="profile-field-input"
            />
          </div>

          {/* Portfolio */}
          <div className="form-field-group">
            <label className="field-label">
              <Globe size={14} className="field-icon" /> Portfolio
            </label>
            <input 
              type="text" 
              value={profile.portfolio}
              onChange={(e) => handleChange('portfolio', e.target.value)}
              className="profile-field-input"
            />
          </div>

          {/* LinkedIn */}
          <div className="form-field-group">
            <label className="field-label">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="field-icon">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
              LinkedIn
            </label>
            <input 
              type="text" 
              value={profile.linkedin}
              onChange={(e) => handleChange('linkedin', e.target.value)}
              className="profile-field-input"
            />
          </div>

        </div>

        {/* Change Password Section */}
        <div className="password-section">
          <div className="password-section-header">
            <Lock size={16} className="label-icon" />
            <h3>Change Password</h3>
          </div>

          <div className="password-fields-grid">
            <div className="form-field-group">
              <label className="field-label">Current Password</label>
              <input 
                type="password" 
                placeholder="Enter current password"
                value={profile.currentPassword}
                onChange={(e) => handleChange('currentPassword', e.target.value)}
                className="profile-field-input"
              />
            </div>

            <div className="form-field-group">
              <label className="field-label">New Password</label>
              <input 
                type="password" 
                placeholder="Enter new password"
                value={profile.newPassword}
                onChange={(e) => handleChange('newPassword', e.target.value)}
                className="profile-field-input"
              />
            </div>

            <div className="form-field-group">
              <label className="field-label">Confirm Password</label>
              <input 
                type="password" 
                placeholder="Confirm new password"
                value={profile.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                className="profile-field-input"
              />
            </div>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="profile-card-footer">
          <button 
            type="button" 
            className="btn-cancel" 
            onClick={handleCancel}
          >
            <X size={14} /> Cancel
          </button>
          <button type="submit" className="btn-save-changes">
            <Save size={14} /> Save Changes
          </button>
        </div>

      </form>
    </div>
  );
}


