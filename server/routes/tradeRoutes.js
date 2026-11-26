const express = require('express');
const router = express.Router();
const dbStore = require('../services/dbStore');
const { protect, optionalAuth } = require('../middleware/auth');

// Helper to mask sensitive contact details for regular visitors/traders
const maskContactDetails = (listing, currentUserId = null, isAdmin = false) => {
  // If user is admin or the owner of this listing, disclose full contact details
  if (isAdmin || (currentUserId && (listing.owner === currentUserId || listing.owner?._id === currentUserId))) {
    return {
      ...listing,
      isContactMasked: false
    };
  }

  // Mask contact info for third-party traders to protect admin brokerage / subscription model
  const originalContact = listing.contactDetails || {};
  const maskedEmail = originalContact.email 
    ? `${originalContact.email.substring(0, 2)}••••@••••.com` 
    : 'Protected by Admin Brokerage';
  
  const rawPhone = originalContact.phone || '';
  const maskedPhone = rawPhone.length > 4 
    ? `+•••• ••• ${rawPhone.slice(-4)}` 
    : '+•• •••• ••••';

  const maskedCompany = originalContact.companyName 
    ? (listing.type === 'export' ? `Verified Exporter (${originalContact.country || listing.originCountry})` : `Verified Buyer (${originalContact.country || listing.destinationCountry})`)
    : 'Verified Trade Member';

  return {
    ...listing,
    isContactMasked: true,
    contactDetails: {
      companyName: maskedCompany,
      contactPerson: 'Verified Representative (Connect via Admin)',
      email: maskedEmail,
      phone: maskedPhone,
      country: originalContact.country || (listing.type === 'export' ? listing.originCountry : listing.destinationCountry),
      taxOrIec: 'Verified & KYC Checked'
    }
  };
};

// GET /api/trades - List active trade requirements (with filters)
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { type, category, country, search } = req.query;
    const currentUserId = req.user ? (req.user._id || req.user.id) : null;
    const isAdmin = req.user ? req.user.role === 'admin' : false;

    // Filter approved trades (or all if admin)
    const filter = {
      ...(type ? { type } : {}),
      ...(category ? { category } : {}),
      ...(country ? { country } : {}),
      ...(search ? { search } : {}),
      ...(isAdmin ? {} : { approvalStatus: 'approved' })
    };

    const listings = await dbStore.getListings(filter);
    const maskedListings = listings.map(l => maskContactDetails(l, currentUserId, isAdmin));

    res.json({
      success: true,
      count: maskedListings.length,
      listings: maskedListings
    });
  } catch (error) {
    console.error('Fetch trades error:', error);
    res.status(500).json({ message: 'Error retrieving trade listings.' });
  }
});

// GET /api/trades/:id - Single listing details
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const listing = await dbStore.getListingById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'Trade listing not found.' });
    }

    const currentUserId = req.user ? (req.user._id || req.user.id) : null;
    const isAdmin = req.user ? req.user.role === 'admin' : false;

    res.json({
      success: true,
      listing: maskContactDetails(listing, currentUserId, isAdmin)
    });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving listing.' });
  }
});

// POST /api/trades - Create trade listing (Export offer or Import requirement)
router.post('/', protect, async (req, res) => {
  try {
    const {
      type, // 'export' or 'import'
      title,
      category,
      hsCode,
      originCountry,
      destinationCountry,
      quantity,
      unit = 'MT',
      targetPriceUSD,
      incoterms = 'FOB',
      description = '',
      specifications = '',
      certifications = []
    } = req.body;

    if (!type || !title || !category || !originCountry || !destinationCountry || !quantity || !targetPriceUSD) {
      return res.status(400).json({ message: 'Please provide all required trade listing fields.' });
    }

    const userId = req.user._id || req.user.id;

    // Build confidential contact details from user profile
    const contactDetails = {
      companyName: req.user.companyName || `${req.user.name} Trading Co.`,
      contactPerson: req.user.name,
      email: req.user.email,
      phone: req.user.phone || 'Provided to Admin',
      country: req.user.country || (type === 'export' ? originCountry : destinationCountry),
      taxOrIec: req.user.iecNumber || 'Verified'
    };

    const newListing = await dbStore.createListing({
      type,
      title,
      category,
      hsCode: hsCode || 'Standard HS',
      originCountry,
      destinationCountry,
      quantity: Number(quantity),
      unit,
      targetPriceUSD: Number(targetPriceUSD),
      incoterms,
      description,
      specifications,
      certifications: Array.isArray(certifications) ? certifications : [certifications],
      contactDetails,
      owner: userId
    });

    res.status(201).json({
      success: true,
      message: newListing.complianceCheck.status === 'PROHIBITED' 
        ? 'Listing flagged as PROHIBITED by trade compliance regulations. Marked for admin review.'
        : 'Trade listing published successfully with automated regulatory clearance.',
      listing: newListing
    });
  } catch (error) {
    console.error('Create listing error:', error);
    res.status(500).json({ message: 'Error posting trade listing.' });
  }
});

// POST /api/trades/:id/connect - User submits connection inquiry (brokered through Admin)
router.post('/:id/connect', protect, async (req, res) => {
  try {
    const listingId = req.params.id;
    const listing = await dbStore.getListingById(listingId);
    if (!listing) {
      return res.status(404).json({ message: 'Trade listing not found.' });
    }

    const { proposedVolume, offeredPriceUSD, message } = req.body;

    if (!proposedVolume || !offeredPriceUSD || !message) {
      return res.status(400).json({ message: 'Please provide proposed volume, price, and message.' });
    }

    const userId = req.user._id || req.user.id;

    const connectionReq = await dbStore.createConnectionRequest({
      listingId,
      listingTitle: listing.title,
      listingType: listing.type,
      requesterUser: userId,
      requesterName: req.user.name,
      requesterEmail: req.user.email,
      requesterPhone: req.user.phone || 'Pending update',
      requesterCompany: req.user.companyName || `${req.user.name} Enterprises`,
      requesterCountry: req.user.country || 'Global',
      proposedVolume,
      offeredPriceUSD: Number(offeredPriceUSD),
      message
    });

    res.status(201).json({
      success: true,
      message: 'Connection request submitted to Trade Administrator! Admin will verify compliance and introduce both parties under our commission brokerage policy.',
      connection: connectionReq
    });
  } catch (error) {
    console.error('Connection request error:', error);
    res.status(500).json({ message: 'Error submitting connection request.' });
  }
});

// GET /api/trades/my/all - Get listings created by current user
router.get('/my/all', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const allListings = await dbStore.getListings({});
    const myListings = allListings.filter(l => l.owner === userId || l.owner?._id === userId);
    
    // User can see their own inquiries
    const myInquiries = await dbStore.getConnections({ requesterUser: userId });

    res.json({
      success: true,
      myListings,
      myInquiries
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching your trade records.' });
  }
});

module.exports = router;
