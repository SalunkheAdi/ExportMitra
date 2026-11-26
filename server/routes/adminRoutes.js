const express = require('express');
const router = express.Router();
const dbStore = require('../services/dbStore');
const { protect, adminOnly } = require('../middleware/auth');

// Apply protection & admin verification to all admin endpoints
router.use(protect);
router.use(adminOnly);

// GET /api/admin/overview - Admin Dashboard summary stats
router.get('/overview', async (req, res) => {
  try {
    const listings = await dbStore.getListings({});
    const connections = await dbStore.getConnections({});
    const rules = await dbStore.getAllRules();

    const totalListings = listings.length;
    const pendingListings = listings.filter(l => l.approvalStatus === 'pending').length;
    const approvedListings = listings.filter(l => l.approvalStatus === 'approved').length;
    const exportListings = listings.filter(l => l.type === 'export').length;
    const importListings = listings.filter(l => l.type === 'import').length;

    const totalInquiries = connections.length;
    const pendingInquiries = connections.filter(c => c.status === 'submitted' || c.status === 'under_admin_review').length;
    const completedDeals = connections.filter(c => c.status === 'completed' || c.status === 'deal_brokered').length;

    const totalPotentialDealVolumeUSD = connections.reduce((acc, curr) => acc + (curr.estimatedDealValueUSD || 0), 0);
    const totalEstimatedCommissionUSD = connections.reduce((acc, curr) => acc + (curr.adminCommissionUSD || 0), 0);

    res.json({
      success: true,
      stats: {
        totalListings,
        pendingListings,
        approvedListings,
        exportListings,
        importListings,
        totalInquiries,
        pendingInquiries,
        completedDeals,
        totalPotentialDealVolumeUSD,
        totalEstimatedCommissionUSD,
        totalRules: rules.length
      }
    });
  } catch (error) {
    console.error('Admin overview error:', error);
    res.status(500).json({ message: 'Failed to fetch admin stats.' });
  }
});

// GET /api/admin/listings - Full listings with UNMASKED importer/exporter contact details!
router.get('/listings', async (req, res) => {
  try {
    // Admin gets raw unmasked listings including owner contactDetails, email, phone, IEC
    const listings = await dbStore.getListings({});
    res.json({
      success: true,
      count: listings.length,
      listings
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve admin listings.' });
  }
});

// PUT /api/admin/listings/:id/status - Moderate listing (approve / reject / update compliance)
router.put('/listings/:id/status', async (req, res) => {
  try {
    const { approvalStatus, rejectionReason, adminNotes } = req.body;
    const updated = await dbStore.updateListing(req.params.id, {
      ...(approvalStatus ? { approvalStatus } : {}),
      ...(rejectionReason !== undefined ? { rejectionReason } : {}),
      ...(adminNotes !== undefined ? { adminNotes } : {})
    });

    if (!updated) {
      return res.status(404).json({ message: 'Listing not found.' });
    }

    res.json({
      success: true,
      message: `Listing status updated to ${approvalStatus}`,
      listing: updated
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update listing status.' });
  }
});

// GET /api/admin/connections - All connection requests with complete Buyer & Seller dossiers
router.get('/connections', async (req, res) => {
  try {
    const connections = await dbStore.getConnections({});
    
    // Attach listing details with seller/buyer contact
    const enriched = await Promise.all(connections.map(async (conn) => {
      const listing = await dbStore.getListingById(conn.listingId);
      return {
        ...conn,
        listingDetails: listing || null
      };
    }));

    res.json({
      success: true,
      count: enriched.length,
      connections: enriched
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve connection requests.' });
  }
});

// PUT /api/admin/connections/:id - Update connection status, commission rate, and notes
router.put('/connections/:id', async (req, res) => {
  try {
    const { status, adminCommissionPercent, adminNotes, introductionSent } = req.body;

    const current = (await dbStore.getConnections({})).find(c => c._id === req.params.id || c.id === req.params.id);
    if (!current) {
      return res.status(404).json({ message: 'Connection record not found.' });
    }

    const commRate = adminCommissionPercent !== undefined ? Number(adminCommissionPercent) : current.adminCommissionPercent;
    const commUSD = ((current.estimatedDealValueUSD || 0) * commRate) / 100;

    const updates = {
      ...(status ? { status } : {}),
      adminCommissionPercent: commRate,
      adminCommissionUSD: commUSD,
      ...(adminNotes !== undefined ? { adminNotes } : {}),
      ...(introductionSent ? { introducedAt: new Date().toISOString() } : {})
    };

    const updated = await dbStore.updateConnection(req.params.id, updates);

    res.json({
      success: true,
      message: 'Connection brokerage updated successfully',
      connection: updated
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update connection.' });
  }
});

module.exports = router;
