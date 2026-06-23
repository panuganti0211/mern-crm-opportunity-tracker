import express from 'express';
import { body } from 'express-validator';
import {
  getOpportunities,
  getOpportunityById,
  createOpportunity,
  updateOpportunity,
  deleteOpportunity,
} from '../controllers/opportunityController.js';
import protect from '../middleware/authMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';

const router = express.Router();

const opportunityValidation = [
  body('customerName').trim().notEmpty().withMessage('Customer name is required'),
  body('contactName').trim().notEmpty().withMessage('Contact name is required'),
  body('contactEmail').isEmail().withMessage('Valid contact email is required'),
  body('contactPhone').trim().notEmpty().withMessage('Contact phone is required'),
  body('requirement').trim().notEmpty().withMessage('Requirement is required'),
  body('estimatedValue').isFloat({ min: 0 }).withMessage('Estimated value must be a positive number'),
  body('stage').isIn(['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost']).withMessage('Invalid stage'),
  body('priority').isIn(['Low', 'Medium', 'High']).withMessage('Invalid priority'),
  body('nextFollowUpDate').isISO8601().withMessage('Valid follow up date is required'),
];

router.use(protect);
router.get('/', getOpportunities);
router.get('/:id', getOpportunityById);
router.post('/', opportunityValidation, validateRequest, createOpportunity);
router.put('/:id', opportunityValidation, validateRequest, updateOpportunity);
router.delete('/:id', deleteOpportunity);

export default router;
