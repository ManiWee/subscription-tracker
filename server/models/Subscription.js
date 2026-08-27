const mongoose = require('mongoose');

const SubscriptionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    cost: {
        type: Number,
        required: true,
    },
    billing_cycle: {
        type: String,
        required: true,
        enum: ['Monthly', 'Yearly'] //this prevents accidentle typos like Month
    },
    category: {
        type: String,
        default: 'Uncategorized'
    },
}, {timestamp: true }); //automatically adds 'createdAt'  and 'updatedAt' timestamps

module.exports = mongoose.model('Subscription', SubscriptionSchema);