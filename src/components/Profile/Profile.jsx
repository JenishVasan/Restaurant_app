import React, { useEffect, useState } from 'react';
import './Profile.css';
import { useNavigate } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { updateProfileLocal } from '../../redux/Slice/authSlice';

function Profile() {
  const {users}=useSelector((state)=>state.auth);
  const navigate = useNavigate()

  const dispatch = useDispatch();
  const [newAvatar, setNewAvatar] = useState(null);

  useEffect(()=>{
    if(!users){
      navigate('/login')
    }
  },[users, navigate])

  const handleSaveAvatar = async () => {
    if (!newAvatar) return;
    
    let imageBase64 = null;
    const reader = new FileReader();
    reader.readAsDataURL(newAvatar);
    await new Promise((resolve) => {
      reader.onloadend = () => {
        imageBase64 = reader.result;
        resolve();
      };
    });

    dispatch(updateProfileLocal({
      imageBase64
    }));
    
    toast.success("Profile image updated successfully! 🚀");
    setNewAvatar(null);
  };
  
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewAvatar(file);
    }
  };
  
  return (
    <div className="profile-ui-container">
      <div className="profile-header-bg"></div>
      <div className="profile-content">
        <div className="profile-avatar-section">
          <div className="profile-avatar" style={{ overflow: 'hidden' }}>
            {newAvatar ? (
              <img src={URL.createObjectURL(newAvatar)} alt="Profile Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : users?.data?.image ? (
              <img src={users.data.image.startsWith('data:') ? users.data.image : `https://zomato-clone-api-5e4m.onrender.com${users.data.image}`} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
            ) : null}
            <span style={{ display: (newAvatar || users?.data?.image) ? 'none' : 'flex', fontSize: '40px', justifyContent: 'center', alignItems: 'center', height: '100%', width: '100%' }}>😊</span>
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginTop: '-10px', marginBottom: '20px' }}>
          <label style={{ cursor: 'pointer', padding: '6px 12px', background: '#f5f5f5', border: '1px solid #ddd', borderRadius: '6px', fontSize: '13px', fontWeight: '500', color: '#333' }}>
            <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarChange} />
            {newAvatar ? "Change Selected" : "Upload New Avatar"}
          </label>
          
          {newAvatar && (
             <div style={{ display: 'flex', gap: '8px' }}>
               <button onClick={handleSaveAvatar} style={{ padding: '6px 12px', background: '#e23744', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>Save Image</button>
               <button onClick={() => setNewAvatar(null)} style={{ padding: '6px 12px', background: '#fff', color: '#333', border: '1px solid #ddd', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>Cancel</button>
             </div>
          )}
        </div>
        
        <div className="profile-details">
          <div className="profile-table-container" style={{ marginTop: '30px', background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <div style={{ marginBottom: '20px', textAlign: 'left' }}>
              <h3 style={{ margin: 0, color: '#1c1c1c' }}>Personal Information</h3>
            </div>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <th style={{ padding: '16px 8px', color: '#666', fontWeight: '500', width: '30%' }}>Full Name</th>
                  <td style={{ padding: '16px 8px', color: '#1c1c1c', fontWeight: '600' }}>{users?.data?.name || 'N/A'}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <th style={{ padding: '16px 8px', color: '#666', fontWeight: '500' }}>Email Address</th>
                  <td style={{ padding: '16px 8px', color: '#1c1c1c' }}>{users?.data?.email || 'N/A'}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #eee' }}>
                  <th style={{ padding: '16px 8px', color: '#666', fontWeight: '500' }}>Phone Number</th>
                  <td style={{ padding: '16px 8px', color: '#1c1c1c' }}>{users?.data?.phone || 'N/A'}</td>
                </tr>
                <tr>
                  <th style={{ padding: '16px 8px', color: '#666', fontWeight: '500' }}>Default Address</th>
                  <td style={{ padding: '16px 8px', color: '#1c1c1c' }}>{users?.data?.address || 'N/A'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
