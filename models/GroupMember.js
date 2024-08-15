const mongoose = require('mongoose');

// تعريف نموذج بيانات عضو الفريق
const teamMemberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    position: { type: String, required: true },
    bio: { type: String, required: true },
    image: { type: String, required: true }
});

const TeamMember = mongoose.model('TeamMember', teamMemberSchema);

module.exports = TeamMember;
