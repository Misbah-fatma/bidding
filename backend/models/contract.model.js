import mongoose from "mongoose";

const OwnerSchema = new mongoose.Schema({
  componentName: String,
  ownerName: String,
  ownerId: String,
  ownershipPercentage: Number,
  notes: String
}, { _id: false });

const ContractSchema = new mongoose.Schema({

  /* ================= BASIC DATA ================= */

  projectCode: String,
  codeLinkFinancial: String,
  codeAfterMerge: String,
  codeEtimad: String,
  secondaryCode: String,
  budgetApprovingYear: Number,
  arabicName: String,
  englishName: String,

  /* ================= ADVANCED DATA ================= */

  expectedDuration: Number,
  estimateDuration: Number,
  originalDuration: Number,
  studyCost: Number,
  costBasedOnBOQ: Number,
  expectedCost: Number,
  contractCost: Number,
  discountOfferPercent: Number,
  discountOfferAmount: Number,
  discountDownPaymentPercent: Number,
  discountDownPaymentAmount: Number,
  boqVatPercent: Number,
  contractVatPercent: Number,

  /* ================= WORKFLOW DATES ================= */

  budgetApprovingDate: Date,
  announcementDate: Date,
  tenderBidEvaluationDate: Date,
  tenderBidSubmittingDate: Date,
  tenderBidTransmittalDate: Date,
  linkRequestDate: Date,
  linkActualRequestDate: Date,
  awardDate: Date,
  startDate: Date,
  finishDate: Date,
  actualFinishDate: Date,
  studyApprovingDate: Date,

  /* ================= BASED ENTITIES ================= */

  type: String,
  subTypeName: String,
  department: String,
  city: String,
  owner: String,
  regionName: String,

  contractor: String,             
  supervisionEngineer: String,    
  consultant: String,             

  /* ================= EXTRA DATA ================= */

  section: String,
  hasStudy: Boolean,
  isYearPlan: Boolean,
  haveProject: Boolean,
  isFinancialRelationship: Boolean,
  financialRelationshipCost: Number,
  contractNumber: String,
  reviewDays: Number,
  contractDate: Date,
  purpose: String,
  relationshipWithProjects: String,
  descriptionArabic: String,
  justifications: String,
  description: String,

  /* ================= MAP ================= */

  locationCoordinates: {
    lat: Number,
    lng: Number
  },
  
  documents: [
  {
    url: String,
    public_id: String
  }
],

  /* ================= COMPONENT OWNERS ================= */

  owners: [OwnerSchema],

  /* ================= META ================= */

  progressPercentage: {
    type: Number,
    default: 0
  },

  status: {
    type: String,
    default: "Normal"
  },

  createdBy: {
    type: String
  }

}, { timestamps: true });

const Contract = mongoose.model("Contract", ContractSchema);

export default Contract;
