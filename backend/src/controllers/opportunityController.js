import Opportunity from '../models/Opportunity.js';

export const getOpportunities = async (req, res, next) => {
  try {
    const { stage, priority, search, page = 1, limit = 10 } = req.query;
    const query = {};

    if (stage) query.stage = stage;
    if (priority) query.priority = priority;
    if (search) query.customerName = { $regex: search, $options: 'i' };

    const total = await Opportunity.countDocuments(query);
    const opportunities = await Opportunity.find(query)
      .populate('owner', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({
      opportunities,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getOpportunityById = async (req, res, next) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id).populate('owner', 'name email');
    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }
    res.status(200).json(opportunity);
  } catch (error) {
    next(error);
  }
};

export const createOpportunity = async (req, res, next) => {
  try {
    const opportunity = await Opportunity.create({
      ...req.body,
      owner: req.user.userId,
    });
    res.status(201).json(opportunity);
  } catch (error) {
    next(error);
  }
};

export const updateOpportunity = async (req, res, next) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);
    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }
    if (opportunity.owner.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized to update this opportunity' });
    }

    const updated = await Opportunity.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteOpportunity = async (req, res, next) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);
    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }
    if (opportunity.owner.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized to delete this opportunity' });
    }

    await opportunity.remove();
    res.status(200).json({ message: 'Opportunity deleted' });
  } catch (error) {
    next(error);
  }
};
