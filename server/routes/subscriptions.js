const express = require('express');
const router = express.Router();
const Subscription = require('../models/Subscription');

// ============================================
// 1. CREATE: Add a new subscription (POST)
// ============================================
router.post('/', async (req, res) => {
    try {
        const newSubscription = new Subscription(req.body);
        const savedSubscription = await newSubscription.save();
        res.status(201).json(savedSubscription);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// ===============================================
// 2. READ: Get all subscriptions (GET)
// ===============================================
router.get('/', async (req, res) => {
    try {
        // we sort by createdAt in decending order (-1) so newest are first
        const subscriptions = await Subscription.find().sort({ createdAt: -1});
        res.status(200).json(subscriptions);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
});

// ================================================
// 3. UPDATE: Edit a subscription (PUT)
// ================================================
router.put('/:id', async (req, res) => {
    try {
        const updatedSubscription = await Subscription.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true } //this tells MongoDB to return the newly updated document
        );
        res.status(200).json(updatedSubscription);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

// ==================================================
// 4. DELETE: Delete a subscription (DELETE)
// ==================================================
router.delete('/:id', async (req, res) => {
    try {
        await Subscription.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Subscription is deleted successfully' }) ;
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
