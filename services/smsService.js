const axios = require('axios');

const sendSMS = async (to, message) => {
  try {
    if (!process.env.SMS_API || !process.env.SMS_TOKEN) {
      console.log('SMS service not configured');
      return { success: false, message: 'SMS service not configured' };
    }

    if (!to || !message) {
      return { success: false, message: 'Phone number and message are required' };
    }

    // Format phone number to 251XXXXXXXXX format for AfroMessage
    let formattedPhone = to.trim().replace(/[\s\-()]/g, '');
    
    // Convert to 251XXXXXXXXX format
    if (formattedPhone.startsWith('+251')) {
      formattedPhone = formattedPhone.substring(1); // Remove +
    } else if (formattedPhone.startsWith('09')) {
      formattedPhone = '251' + formattedPhone.substring(1); // 09XXXXXXXX -> 251XXXXXXXXX
    } else if (formattedPhone.startsWith('9')) {
      formattedPhone = '251' + formattedPhone; // 9XXXXXXXX -> 251XXXXXXXXX
    } else if (!formattedPhone.startsWith('251')) {
      formattedPhone = '251' + formattedPhone; // Add 251 prefix
    }

    const payload = {
      from: process.env.IDENTIFIER_ID,
      sender: process.env.SENDER_NAME,
      to: formattedPhone,
      message: message,
      callback: process.env.CALLBACK || ''
    };

    console.log('Sending SMS to:', formattedPhone);

    const result = await axios.post(process.env.SMS_API, payload, {
      headers: {
        'Authorization': `Bearer ${process.env.SMS_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('SMS Response:', result.data);
    
    if (result.data.acknowledge === 'success') {
      return { success: true, data: result.data };
    } else {
      return { 
        success: false, 
        message: result.data.response?.errors?.[0] || 'SMS failed',
        data: result.data 
      };
    }
  } catch (error) {
    console.error('SMS Error:', error.response?.data || error.message);
    return { success: false, message: error.response?.data?.message || error.message };
  }
};

const sendNotificationSMS = async (user, notification) => {
  try {
    if (!user.phone || !user.preferences?.notifications?.sms) {
      return { success: false, message: 'SMS notifications disabled or no phone number' };
    }

    const message = `${notification.title}\n${notification.message || ''}\n\n- Notion App`;
    
    return await sendSMS(user.phone, message);
  } catch (error) {
    console.error('Error sending notification SMS:', error);
    return { success: false, message: error.message };
  }
};

// Send SMS for sharing notifications (documents, notes, etc.)
const sendSharingSMS = async (user, shareData) => {
  try {
    if (!user.phone || !user.phone.trim()) {
      console.log(`⚠️ No phone number for user ${user.name || user._id || user.id}`);
      return { success: false, message: 'No phone number configured' };
    }

    const { type, title, sharedBy, sharedByName } = shareData;
    
    // Create customized message based on share type
    let message = '';
    if (type === 'note') {
      message = `📝 Note Shared!\n\nHi ${user.name}, ${sharedByName} shared a note "${title}" with you.\n\nCheck your Notion App to view it.\n\n- Notion App`;
    } else if (type === 'document') {
      message = `📄 Document Shared!\n\nHi ${user.name}, ${sharedByName} shared a document "${title}" with you.\n\nCheck your Notion App to view it.\n\n- Notion App`;
    } else if (type === 'report') {
      message = `📊 Report Shared!\n\nHi ${user.name}, ${sharedByName} shared a report "${title}" with you.\n\nCheck your Notion App to view it.\n\n- Notion App`;
    } else {
      message = `🔔 Shared with you!\n\nHi ${user.name}, ${sharedByName} shared "${title}" with you.\n\nCheck your Notion App to view it.\n\n- Notion App`;
    }
    
    console.log(`📱 Sending ${type || 'item'} sharing SMS to ${user.phone}`);
    return await sendSMS(user.phone, message);
  } catch (error) {
    console.error('❌ Error sending sharing SMS:', error);
    return { success: false, message: error.message };
  }
};

// Send SMS for company admin creation
const sendCompanyAdminSMS = async (phone, companyData) => {
  try {
    if (!phone) {
      return { success: false, message: 'No phone number provided' };
    }

    const { companyId, companyName, companyUrl, username, password } = companyData;
    
    const message = `🏢 Company Admin Account Created!\n\nCompany: ${companyName}\nCompany ID: ${companyId}\nUsername: ${username}\nPassword: ${password}\n\nLogin at: ${companyUrl}\n\n- Notion App`;
    
    console.log(`📱 Sending company admin SMS to ${phone}`);
    return await sendSMS(phone, message);
  } catch (error) {
    console.error('Error sending company admin SMS:', error);
    return { success: false, message: error.message };
  }
};

// Send SMS for user registration
const sendRegistrationSMS = async (phone, userData) => {
  try {
    if (!phone) {
      return { success: false, message: 'No phone number provided' };
    }

    const { name, username, password, companyName } = userData;
    
    const message = `📝 Registration Successful!\n\nHi ${name}, your registration for ${companyName} is pending approval.\n\nUsername: ${username}\nPassword: ${password}\n\nYou will receive another SMS once approved.\n\n- Notion App`;
    
    console.log(`📱 Sending registration SMS to ${phone}`);
    return await sendSMS(phone, message);
  } catch (error) {
    console.error('Error sending registration SMS:', error);
    return { success: false, message: error.message };
  }
};

// Send SMS for user approval
const sendApprovalSMS = async (phone, userData) => {
  try {
    if (!phone) {
      return { success: false, message: 'No phone number provided' };
    }

    const { name, username, password, companyUrl } = userData;
    
    const message = `✅ Account Approved!\n\nHi ${name}, your account has been approved!\n\nUsername: ${username}\nPassword: ${password}\n\nYou can now login at: ${companyUrl}\n\n- Notion App`;
    
    console.log(`📱 Sending approval SMS to ${phone}`);
    return await sendSMS(phone, message);
  } catch (error) {
    console.error('Error sending approval SMS:', error);
    return { success: false, message: error.message };
  }
};

// Send SMS for user disapproval
const sendDisapprovalSMS = async (phone, userData) => {
  try {
    if (!phone) {
      return { success: false, message: 'No phone number provided' };
    }

    const { name, companyName } = userData;
    
    const message = `❌ Registration Declined\n\nHi ${name}, your registration for ${companyName} has been declined.\n\nPlease contact your manager for more information.\n\n- Notion App`;
    
    console.log(`📱 Sending disapproval SMS to ${phone}`);
    return await sendSMS(phone, message);
  } catch (error) {
    console.error('Error sending disapproval SMS:', error);
    return { success: false, message: error.message };
  }
};

// Send SMS for member creation by manager
const sendMemberCreationSMS = async (phone, userData) => {
  try {
    if (!phone) {
      return { success: false, message: 'No phone number provided' };
    }

    const { name, username, password, companyUrl, createdBy } = userData;
    
    const message = `👥 Account Created!\n\nHi ${name}, a team account has been created for you by ${createdBy}.\n\nUsername: ${username}\nPassword: ${password}\n\nYou can login immediately at: ${companyUrl}\n\n- Notion App`;
    
    console.log(`📱 Sending member creation SMS to ${phone}`);
    return await sendSMS(phone, message);
  } catch (error) {
    console.error('Error sending member creation SMS:', error);
    return { success: false, message: error.message };
  }
};

// Send SMS for project assignment
const sendProjectAssignmentSMS = async (phone, assignmentData) => {
  try {
    if (!phone) {
      return { success: false, message: 'No phone number provided' };
    }

    const { userName, projectTitle, assignedBy, companyUrl } = assignmentData;
    
    const message = `📊 Project Assignment!\n\nHi ${userName}, you have been assigned to project: "${projectTitle}" by ${assignedBy}.\n\nCheck your Notion App to view project details and start working.\n\nLogin at: ${companyUrl || 'your company portal'}\n\n- Notion App`;
    
    console.log(`📱 Sending project assignment SMS to ${phone}`);
    return await sendSMS(phone, message);
  } catch (error) {
    console.error('Error sending project assignment SMS:', error);
    return { success: false, message: error.message };
  }
};

// Send SMS for project viewer access
const sendProjectViewerSMS = async (phone, viewerData) => {
  try {
    if (!phone) {
      return { success: false, message: 'No phone number provided' };
    }

    const { userName, projectTitle, addedBy, companyUrl } = viewerData;
    
    const message = `👁️ Project Viewer Access!\n\nHi ${userName}, you have been added as a viewer to project: "${projectTitle}" by ${addedBy}.\n\nYou can now view and track this project in your Notion App.\n\nLogin at: ${companyUrl || 'your company portal'}\n\n- Notion App`;
    
    console.log(`📱 Sending project viewer access SMS to ${phone}`);
    return await sendSMS(phone, message);
  } catch (error) {
    console.error('Error sending project viewer SMS:', error);
    return { success: false, message: error.message };
  }
};

// Send SMS for password change notification
const sendPasswordChangeSMS = async (phone, passwordData) => {
  try {
    if (!phone) {
      return { success: false, message: 'No phone number provided' };
    }

    const { name, username, newPassword } = passwordData;
    
    const message = `🔐 Password Changed!\n\nHi ${name}, your password has been changed successfully.\n\nUsername: ${username}\nNew Password: ${newPassword}\n\nIf you did not make this change, please contact your administrator immediately.\n\n- Notion App`;
    
    console.log(`📱 Sending password change SMS to ${phone}`);
    return await sendSMS(phone, message);
  } catch (error) {
    console.error('Error sending password change SMS:', error);
    return { success: false, message: error.message };
  }
};

module.exports = {
  sendSMS,
  sendNotificationSMS,
  sendSharingSMS,
  sendCompanyAdminSMS,
  sendRegistrationSMS,
  sendApprovalSMS,
  sendDisapprovalSMS,
  sendMemberCreationSMS,
  sendProjectAssignmentSMS,
  sendProjectViewerSMS,
  sendPasswordChangeSMS
};
