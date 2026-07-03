import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        maxlength: [100, 'Name cannot exceed 100 characters'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
    },
    passwordHash: {
        type: String,
        required: [true, 'Password is required'],
        select: false, // Never return password in queries
    },
    role: {
        type: String,
        enum: ['super_admin', 'zone_admin', 'officer', 'citizen'],
        required: [true, 'Role is required'],
    },
    cnic: {
        type: String,
        // Required for citizens only — validated in controller
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        unique: true,
    },
    zoneId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Zone',
        default: null, // null for citizens and super-admins
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    refreshToken: {
        type: String,
        select: false,
    },
}, {
    timestamps: true, // adds createdAt, updatedAt
});

// Hash password BEFORE saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('passwordHash')) return next();
    // NFR-06: bcrypt cost factor >= 12
    this.passwordHash = await bcrypt.hash(this.passwordHash, 12);
    next();
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.passwordHash);
};

const User = mongoose.model('User', userSchema);
export default User;