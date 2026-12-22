import { SAMPLE_CATEGORIES, type SampleDocument, type SampleListItem } from '@/data/samples/types';
import { allSamplesList } from '@/data/samples';
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabase';
import {
  sampleAdministrativeLetterData,
  sampleBankLetterData,
  sampleMunicipalityLetterData,
  sampleSocialSecurityLetterData,
  sampleCivilRegistryLetterData,
  sampleLaborOfficeLetterData,
  sampleUniversityLetterData,
  sampleInspectionOrganizationLetterData,
  samplePresidentLetterData,
  sampleLeaderOfficeLetterData,
  samplePetitionData,
  sampleLegalBriefData,
  sampleComplaintData,
  sampleAppealData,
  sampleInsolvencyData,
  sampleBailReductionData,
  sampleLegalNoticeData,
  sampleObjectionNonProsecutionOrderData,
  sampleObjectionAbsentJudgmentData,
  sampleConditionalReleaseData,
  sampleBailToSuretyData,
  sampleLetterToGovernorData,
  sampleLetterToTaxOfficeData,
  sampleBailSubstitutionData,
  sampleDetentionToBailData,
  sampleReleaseOfBailData,
  sampleBailAcceptanceRequestData,
  sampleElectronicTagRequestData,
  sampleSentenceSuspensionRequestData,
  sampleVerdictSurrenderDiscountData,
  sampleExpertOpinionObjectionData,
  sampleExpertOpinionObjectionBriefData,
  sampleExpertRecusalObjectionBriefData,
  sampleExpertDepositPaymentBriefData,
  sampleEvidencePreservationPetitionData,
  sampleCourtFeeInsolvencyData,
  sampleJudgmentEnforcementGracePeriodData,
  sampleObjectionStayOfProsecutionData,
  sampleCriminalRehabilitationCertificateData,
  sampleCheckBouncedComplaintData,
  sampleCheckExecutionPetitionData,
  sampleCheckPaymentDemandData,
  sampleCheckCivilClaimData,
  sampleCheckStopPaymentObjectionData,
  samplePromissoryNoteClaimData,
  sampleEvictionExpiredLeaseData,
  sampleEvictionNonpaymentRentData,
  sampleRentDepositClaimData,
  samplePropertyPossessionClaimData,
  sampleObjectionToCriminalSecurityData,
  sampleBailReleaseSuretyRequestData,
  samplePrisonerFurloughRequestData,
  sampleFineInstallmentPetitionData,
  sampleSayadCheckClaimPetitionData,
  sampleCheckExecutionObjectionData,
  samplePromissoryNoteProtestObjectionData,
  sampleAuctionDepositRefundRequestData,
  sampleAuctionDeedTransferRequestData,
  sampleAuctionCancellationObjectionData,
  sampleImpoundedAssetsPaymentApprovalRequestData,
  sampleImpoundedAssetsHandoverChecklistData,
  sampleMehriehExecutionRegistryPetitionData,
  sampleMehriehInstallmentPetitionData,
  sampleNafaqahClaimPetitionData,
  sampleProvisionalAttachmentPetitionData,
  samplePropertyAttachmentLiftingRequestData,
  sampleThirdPartyObjectionToExecutionData,
  sampleOfficialDeedCompulsionPetitionData,
  sampleContractCancellationNoticePetitionData,
  sampleAdministrativeCourtJusticeComplaintData,
  sampleLaborBoardWageInsuranceComplaintData,
  sampleThirdPartyObjectionOrdinaryDeedData,
  sampleInsolvencyAppealCourtFeeFormData,
  sampleCheckCarcassRestitutionData,
  sampleInsultDefamationDefenseData,
  sampleArticle477RequestData,
  samplePropertyEvictionRemovalClaimData,
  sampleRentEquivalentClaimData,
  sampleRightInterferenceRemovalClaimData,
  sampleContractNullificationPetitionData,
  sampleMoneyRefundPetitionData,
  sampleDamagesClaimPetitionData,
  sampleMahriehCourtPetitionData,
  sampleDowryReturnPetitionData,
  sampleChildCustodyPetitionData,
  sampleChildVisitationPetitionData,
  sampleDivorceByWifePetitionData,
  sampleMutualConsentDivorcePetitionData,
  sampleInheritanceCertificatePetitionData,
  sampleLicensePlateRemovalPetitionData,
  sampleNameChangePetitionData,
  sampleRentAdjustmentPetitionData,
  sampleFraudComplaintData,
  sampleBreachOfTrustComplaintData,
  sampleTheftComplaintData,
  sampleForgeryComplaintData,
  sampleBankLoanRequestData,
  sampleBankDebtInstallmentData,
  sampleBankPenaltyWaiverData,
  sampleBankMortgageReleaseData,
  sampleBankCheckClearingData,
  sampleBankComplaintData,
  sampleRealEstateRegistryLetterData,
  sampleDiscretionaryPunishmentsLetterData,
  samplePassportOfficeLetterData,
  sampleReliefFoundationLetterData,
  sampleEducationOfficeLetterData,
  samplePowerCompanyLetterData,
  sampleGasCompanyLetterData,
  sampleWaterCompanyLetterData,
  sampleAgriculturalOfficeLetterData,
  sampleNaturalResourcesLetterData,
  sampleGuildUnionLetterData,
  sampleTransportationRoadOfficeLetterData,
  sampleCaseProceedingsExpediteRequestData,
  sampleIntoleranceOfPunishmentRequestData,
  sampleSentencePronouncementSuspensionRequestData,
  sampleWifeResidenceCourtJurisdictionRequestData,
  sampleRepresentativeIntroductionRequestData,
  sampleLawyerDismissalNoticeRequestData,
  sampleRemainingFourMonthsImprisonmentPardonRequestData,
  sampleSentenceReductionVictimConsentRequestData,
  sampleResidentialLeaseContractData,
  sampleCommercialLeaseContractData,
  samplePropertySalesContractData,
  sampleCarSalesContractData,
  sampleEmploymentFixedTermContractData,
  sampleConstructionContractorContractData,
  samplePartnershipInConstructionContractData,
  sampleLifePeaceDeedContractData,
  sampleMortgageLoanLeaseContractData,
  sampleJaalaServiceContractData,
  sampleWebDevelopmentContractData,
  sampleNdaConfidentialityContractData,
  sampleAdministrativePowerOfAttorneyContractData,
  sampleBusinessPartnershipContractData,
  sampleSalesAgencyDistributionContractData,
  sampleCivilSettlementCompromiseContractData,
  sampleGoldInstallmentSalesContractData,
  sampleCommercialExclusiveConsultingContractData,
  sampleInfluencerSocialMediaAdvertisingContractData,
  sampleShareTransferAgreementContractData,
  sampleMotorcycleSalesContractData,
  sampleCarAllocationTransferContractData,
  sampleGoodwillSarghofliTransferContractData,
  sampleLiabilityWaiverReleaseContractData,
  sampleCapitalInvestmentProfitSharingContractData,
  sampleInterestFreeLoanContractData,
  sampleGuaranteeCheckEscrowContractData,
  sampleMutualDivorceSettlementAgreementData,
  sampleCaseAccessRestrictionRequestData,
  sampleJudicialCommissionRequestData,
  sampleArrestWarrantRequestData,
  sampleEvidencePreservationData,
  sampleDiyaInstallmentPetitionData,
  sampleCriminalRetrialArticle474PetitionData,
  sampleMotherIranianCitizenshipApplicationData,
  sampleCitizenshipFileDefectResolutionRequestData,
  sampleCitizenshipDocumentAuthenticityObjectionData,
  sampleCitizenshipSecurityRejectionObjectionData,
  sampleCitizenshipCommissionAppealRequestData,
  sampleForeignFatherResidencePermitRequestData,
  sampleMaternalFiliationProofPetitionData,
  samplePaternalFiliationProofPetitionData,
  sampleFiliationProofBirthCertificatePetitionData,
  sampleStatelessIranBornParentCitizenshipRequestData,
  sampleArticle976Clause4NationalityVerificationRequestData,
  sampleArticle976Clause4BirthCertificateRequestData,
  sampleCivilRegistryBirthCertificateCompulsionPetitionData,
  sampleIranianNationalityProofBirthCertificatePetitionData,
  sampleIdentityNationalityProofBirthCertificatePetitionData,
  sampleCivilRegistryDisputeBoardObjectionData,
  sampleAnnulDisputeBoardDecisionPetitionData,
  sampleSuspectedNationalityVerificationRequestData,
  sampleSuspectedNationalityDecisionObjectionData,
  sampleAbroadBornMotherIranianCitizenshipRequestData,
  sampleLitigationCostInsolvencyPetitionData,
  samplePhishingUnauthorizedWithdrawalComplaintData,
  sampleCryptoFraudComplaintData,
  sampleOnlineShoppingFraudComplaintData,
  sampleUnauthorizedAccessHackingComplaintData,
  samplePrivateImagePublicationThreatsData,
  sampleFakeIdentityImpersonationData,
  sampleAccidentalRetrialPetitionData,
  sampleAccidentalThirdPartyObjectionPetitionData,
  sampleAddressChangeNotificationBriefData,
  sampleAppealWaverAcceptanceBriefData,
  sampleArbitrationEnforcementRefusalBriefData,
  sampleAttachedPropertySubstitutionRequestData,
  sampleAttachmentOrderObjectionBriefData,
  sampleCivilAppealPetitionData,
  sampleCivilFormalObjectionsArticle84BriefData,
  sampleClaimIncreaseModificationBriefData,
  sampleClaimPetitionWithdrawalBriefData,
  sampleClaimReductionBriefData,
  sampleClericalErrorJudgmentCorrectionRequestData,
  sampleConsolidatedProceedingsRequestData,
  sampleCounterclaimPetitionData,
  sampleCourtClerkAppealRejectionObjectionData,
  sampleCrossAppealBriefData,
  sampleDefaultJudgmentObjectionWaKhahiPetitionData,
  sampleDefaultJudgmentSecurityDemandRequestData,
  sampleDefendantResidenceJurisdictionObjectionBriefData,
  sampleDocumentForgeryClaimBriefData,
  sampleDocumentInspectionAtRegistryRequestData,
  sampleDocumentSignatureDenialBriefData,
  sampleEnforcementStayDuringWaKhahiRequestData,
  sampleForeignPlaintiffSecurityRequestData,
  sampleForgedDocumentOriginalSubmissionDemandData,
  sampleGroundlessClaimSecurityRequestData,
  sampleHearingSessionAdjournmentConsentRequestData,
  sampleJudgeDisqualificationRecusalRequestData,
  sampleLateWaKhahiPetitionWithJustifiedExcuseData,
  sampleLawyerConflictOfInterestObjectionData,
  sampleLawyerJustifiedAbsenceRequestData,
  sampleLawyerNoAppealAuthorityNoticeData,
  sampleLawyerResignationNoticeRequestData,
  sampleLitigantDeathIncapacitySuspensionBriefData,
  sampleLitigationDamagesPetitionData,
  sampleOathTakingRequestBriefData,
  sampleOfficeManagerPetitionRejectionObjectionData,
  sampleOriginalDocumentsPresentationDemandBriefData,
  samplePetitionDefectRectificationBriefData,
  sampleProvisionalAttachmentCancellationRequestData,
  sampleProvisionalAttachmentDamagesClaimRequestData,
  sampleProvisionalAttachmentExecutionBeforeServiceRequestData,
  sampleRetrialExecutionStayRequestData,
  sampleRetrialPetitionData,
  sampleStayOfProceedingsAnatRequestData,
  sampleSupremeCourtCassationPetitionData,
  sampleSupremeCourtCassationResponseBriefData,
  sampleSupremeCourtExecutionStayRequestData,
  sampleTemporaryInjunctionCancellationRequestData,
  sampleTemporaryInjunctionLiftingBySecurityRequestData,
  sampleTemporaryInjunctionRequestData,
  sampleThirdPartyDefendantResponseBriefData,
  sampleThirdPartyInterventionPetitionData,
  sampleThirdPartyJoinderDeclarationBriefData,
  sampleThirdPartyJoinderPetitionData,
  sampleThirdPartyObjectionExecutionStayRequestData,
  sampleThirdPartyObjectionPetitionData,
  sampleUnknownResidenceNewspaperPublicationRequestData,
  sampleWitnessRebuttalObjectionBriefData,
} from '@/data/samples';

// Helper to normalize and ensure all required fields for a SampleDocument
function normalizeSample(item: SampleDocument): SampleDocument {
  const slug = item.slug;
  const rawTitle = item.title || item.h1Title || '';
  const title = (rawTitle && rawTitle !== 'undefined') ? rawTitle : 'نمونه سند رسمی و قضایی';
  const shortDescription = (item.shortDescription && item.shortDescription !== 'undefined')
    ? item.shortDescription
    : (item.heroSubtitle && item.heroSubtitle !== 'undefined')
    ? item.heroSubtitle
    : '';
  const content = item.content || item.sampleStructureContent || item.sampleText || '';
  const excerpt =
    item.excerpt ||
    (item.whatIsParagraphs && item.whatIsParagraphs.length > 0
      ? item.whatIsParagraphs[0]
      : shortDescription);
  const audience =
    item.audience ||
    'عموم شهروندان، مراجعین به مراجع قضایی و اداری، متقاضیان و وکلای دادگستری.';
  const messengerMessage =
    item.messengerMessage ||
    `سلام، درباره ${title} سؤال دارم. لطفاً راهنمایی می‌کنید؟`;

  const whenToUse =
    item.whenToUse ||
    (item.whenToUseList
      ? item.whenToUseList.map((w) => ({ title: w.title, desc: w.desc || '' }))
      : []);

  const documents =
    item.documents ||
    (item.requiredInfoList
      ? item.requiredInfoList.map((r) => ({ title: r.title, desc: r.desc || '' }))
      : []);

  const importantNotes =
    item.importantNotes ||
    item.legalNotesList ||
    [
      'پیش از ثبت در سامانه ثنا یا تحویل به مرجع مربوطه، کلیه اطلاعات هویتی و تاریخ‌ها را مجدداً تطبیق دهید.',
      'پیوست کردن منظم اسناد و مستندات ادعایی موجب تسریع در بررسی پرونده می‌گردد.',
      'در صورت نیاز به استدلال‌های تخصصی، مشاوره با کارشناسان نگارش یار توصیه می‌شود.',
    ];

  const commonMistakes =
    item.commonMistakes ||
    item.commonMistakesList ||
    [
      {
        mistake: 'عدم درج دقیق شماره پرونده یا ابلاغیه',
        impact: 'تأخیر در ثبت و بایگانی لوایح در شعبه.',
        solution: 'شماره ۱۶ رقمی پرونده و شماره بایگانی را در بالای برگه قید کنید.',
      },
    ];

  const legalBasis =
    item.legalBasis || [
      {
        article: 'مقررات عمومی آیین دادرسی و مکاتبات اداری',
        title: 'اصول استنادپذیری اسناد',
        description: 'رعایت سلسله‌مراتب و اختیارات قانونی مرجع رسیدگی‌کننده.',
      },
    ];

  const faq =
    item.faq ||
    (item.faqs
      ? item.faqs.map((f) => ({ question: f.q, answer: f.a }))
      : []);

  const rawCategory = item.category || item.categoryName;
  const category = (rawCategory && rawCategory !== 'undefined') ? rawCategory : 'درخواست‌های قضایی';

  return {
    ...item,
    id: item.id || slug,
    slug,
    title,
    shortDescription,
    category,
    intent: item.intent || 'legal-document',
    excerpt,
    content,
    audience,
    whenToUse,
    documents,
    importantNotes,
    commonMistakes,
    legalBasis,
    faq,
    messengerMessage,
    publishedAt: item.publishedAt || '2026-01-15T08:00:00.000Z',
    updatedAt: item.updatedAt || '2026-08-16T12:00:00.000Z',
    author: item.author || {
      name: 'تیم حقوقی نگارش یار',
      role: 'متخصص تنظیم اوراق قضایی و اداری',
    },
    reviewer: item.reviewer || {
      name: 'بررسی و نظارت حقوقی نگارش یار',
      role: 'دپارتمان نظارت بر متون و استانداردهای دادرسی',
      date: '2026-08-16',
    },
    status: item.status || 'published',
    relatedSamples: item.relatedSamples || [],
  };
}

const rawSamples: SampleDocument[] = [
  sampleBailReductionData,
  sampleBailToSuretyData,
  sampleBailSubstitutionData,
  sampleDetentionToBailData,
  sampleReleaseOfBailData,
  sampleBailAcceptanceRequestData,
  sampleElectronicTagRequestData,
  sampleSentenceSuspensionRequestData,
  sampleVerdictSurrenderDiscountData,
  sampleExpertOpinionObjectionData,
  sampleExpertOpinionObjectionBriefData,
  sampleExpertRecusalObjectionBriefData,
  sampleExpertDepositPaymentBriefData,
  sampleEvidencePreservationPetitionData,
  sampleCourtFeeInsolvencyData,
  sampleJudgmentEnforcementGracePeriodData,
  sampleObjectionStayOfProsecutionData,
  sampleCriminalRehabilitationCertificateData,
  sampleObjectionNonProsecutionOrderData,
  sampleAdministrativeLetterData,
  sampleBankLetterData,
  sampleMunicipalityLetterData,
  sampleSocialSecurityLetterData,
  sampleCivilRegistryLetterData,
  sampleLaborOfficeLetterData,
  sampleUniversityLetterData,
  sampleInspectionOrganizationLetterData,
  samplePresidentLetterData,
  sampleLeaderOfficeLetterData,
  samplePetitionData,
  sampleLegalBriefData,
  sampleComplaintData,
  sampleAppealData,
  sampleInsolvencyData,
  sampleLegalNoticeData,
  sampleObjectionAbsentJudgmentData,
  sampleConditionalReleaseData,
  sampleLetterToGovernorData,
  sampleLetterToTaxOfficeData,
  sampleCheckBouncedComplaintData,
  sampleCheckExecutionPetitionData,
  sampleCheckPaymentDemandData,
  sampleCheckCivilClaimData,
  sampleCheckStopPaymentObjectionData,
  samplePromissoryNoteClaimData,
  sampleEvictionExpiredLeaseData,
  sampleEvictionNonpaymentRentData,
  sampleRentDepositClaimData,
  samplePropertyPossessionClaimData,
  sampleObjectionToCriminalSecurityData,
  sampleBailReleaseSuretyRequestData,
  samplePrisonerFurloughRequestData,
  sampleFineInstallmentPetitionData,
  sampleSayadCheckClaimPetitionData,
  sampleCheckExecutionObjectionData,
  samplePromissoryNoteProtestObjectionData,
  sampleAuctionDepositRefundRequestData,
  sampleAuctionDeedTransferRequestData,
  sampleAuctionCancellationObjectionData,
  sampleImpoundedAssetsPaymentApprovalRequestData,
  sampleImpoundedAssetsHandoverChecklistData,
  sampleMehriehExecutionRegistryPetitionData,
  sampleMehriehInstallmentPetitionData,
  sampleNafaqahClaimPetitionData,
  sampleProvisionalAttachmentPetitionData,
  samplePropertyAttachmentLiftingRequestData,
  sampleThirdPartyObjectionToExecutionData,
  sampleOfficialDeedCompulsionPetitionData,
  sampleContractCancellationNoticePetitionData,
  sampleAdministrativeCourtJusticeComplaintData,
  sampleLaborBoardWageInsuranceComplaintData,
  sampleThirdPartyObjectionOrdinaryDeedData,
  sampleInsolvencyAppealCourtFeeFormData,
  sampleCheckCarcassRestitutionData,
  sampleInsultDefamationDefenseData,
  sampleArticle477RequestData,
  samplePropertyEvictionRemovalClaimData,
  sampleRentEquivalentClaimData,
  sampleRightInterferenceRemovalClaimData,
  sampleContractNullificationPetitionData,
  sampleMoneyRefundPetitionData,
  sampleDamagesClaimPetitionData,
  sampleMahriehCourtPetitionData,
  sampleDowryReturnPetitionData,
  sampleChildCustodyPetitionData,
  sampleChildVisitationPetitionData,
  sampleDivorceByWifePetitionData,
  sampleMutualConsentDivorcePetitionData,
  sampleInheritanceCertificatePetitionData,
  sampleLicensePlateRemovalPetitionData,
  sampleNameChangePetitionData,
  sampleRentAdjustmentPetitionData,
  sampleFraudComplaintData,
  sampleBreachOfTrustComplaintData,
  sampleTheftComplaintData,
  sampleForgeryComplaintData,
  sampleBankLoanRequestData,
  sampleBankDebtInstallmentData,
  sampleBankPenaltyWaiverData,
  sampleBankMortgageReleaseData,
  sampleBankCheckClearingData,
  sampleBankComplaintData,
  sampleRealEstateRegistryLetterData,
  sampleDiscretionaryPunishmentsLetterData,
  samplePassportOfficeLetterData,
  sampleReliefFoundationLetterData,
  sampleEducationOfficeLetterData,
  samplePowerCompanyLetterData,
  sampleGasCompanyLetterData,
  sampleWaterCompanyLetterData,
  sampleAgriculturalOfficeLetterData,
  sampleNaturalResourcesLetterData,
  sampleGuildUnionLetterData,
  sampleTransportationRoadOfficeLetterData,
  sampleCaseProceedingsExpediteRequestData,
  sampleIntoleranceOfPunishmentRequestData,
  sampleSentencePronouncementSuspensionRequestData,
  sampleWifeResidenceCourtJurisdictionRequestData,
  sampleRepresentativeIntroductionRequestData,
  sampleLawyerDismissalNoticeRequestData,
  sampleRemainingFourMonthsImprisonmentPardonRequestData,
  sampleSentenceReductionVictimConsentRequestData,
  sampleResidentialLeaseContractData,
  sampleCommercialLeaseContractData,
  samplePropertySalesContractData,
  sampleCarSalesContractData,
  sampleEmploymentFixedTermContractData,
  sampleConstructionContractorContractData,
  samplePartnershipInConstructionContractData,
  sampleLifePeaceDeedContractData,
  sampleMortgageLoanLeaseContractData,
  sampleJaalaServiceContractData,
  sampleWebDevelopmentContractData,
  sampleNdaConfidentialityContractData,
  sampleAdministrativePowerOfAttorneyContractData,
  sampleBusinessPartnershipContractData,
  sampleSalesAgencyDistributionContractData,
  sampleCivilSettlementCompromiseContractData,
  sampleGoldInstallmentSalesContractData,
  sampleCommercialExclusiveConsultingContractData,
  sampleInfluencerSocialMediaAdvertisingContractData,
  sampleShareTransferAgreementContractData,
  sampleMotorcycleSalesContractData,
  sampleCarAllocationTransferContractData,
  sampleGoodwillSarghofliTransferContractData,
  sampleLiabilityWaiverReleaseContractData,
  sampleCapitalInvestmentProfitSharingContractData,
  sampleInterestFreeLoanContractData,
  sampleGuaranteeCheckEscrowContractData,
  sampleMutualDivorceSettlementAgreementData,
  sampleCaseAccessRestrictionRequestData,
  sampleJudicialCommissionRequestData,
  sampleArrestWarrantRequestData,
  sampleEvidencePreservationData,
  sampleDiyaInstallmentPetitionData,
  sampleCriminalRetrialArticle474PetitionData,
  sampleMotherIranianCitizenshipApplicationData,
  sampleCitizenshipFileDefectResolutionRequestData,
  sampleCitizenshipDocumentAuthenticityObjectionData,
  sampleCitizenshipSecurityRejectionObjectionData,
  sampleCitizenshipCommissionAppealRequestData,
  sampleForeignFatherResidencePermitRequestData,
  sampleMaternalFiliationProofPetitionData,
  samplePaternalFiliationProofPetitionData,
  sampleFiliationProofBirthCertificatePetitionData,
  sampleStatelessIranBornParentCitizenshipRequestData,
  sampleArticle976Clause4NationalityVerificationRequestData,
  sampleArticle976Clause4BirthCertificateRequestData,
  sampleCivilRegistryBirthCertificateCompulsionPetitionData,
  sampleIranianNationalityProofBirthCertificatePetitionData,
  sampleIdentityNationalityProofBirthCertificatePetitionData,
  sampleCivilRegistryDisputeBoardObjectionData,
  sampleAnnulDisputeBoardDecisionPetitionData,
  sampleSuspectedNationalityVerificationRequestData,
  sampleSuspectedNationalityDecisionObjectionData,
  sampleAbroadBornMotherIranianCitizenshipRequestData,
  sampleLitigationCostInsolvencyPetitionData,
  samplePhishingUnauthorizedWithdrawalComplaintData,
  sampleCryptoFraudComplaintData,
  sampleOnlineShoppingFraudComplaintData,
  sampleUnauthorizedAccessHackingComplaintData,
  samplePrivateImagePublicationThreatsData,
  sampleFakeIdentityImpersonationData,
  sampleAccidentalRetrialPetitionData,
  sampleAccidentalThirdPartyObjectionPetitionData,
  sampleAddressChangeNotificationBriefData,
  sampleAppealWaverAcceptanceBriefData,
  sampleArbitrationEnforcementRefusalBriefData,
  sampleAttachedPropertySubstitutionRequestData,
  sampleAttachmentOrderObjectionBriefData,
  sampleCivilAppealPetitionData,
  sampleCivilFormalObjectionsArticle84BriefData,
  sampleClaimIncreaseModificationBriefData,
  sampleClaimPetitionWithdrawalBriefData,
  sampleClaimReductionBriefData,
  sampleClericalErrorJudgmentCorrectionRequestData,
  sampleConsolidatedProceedingsRequestData,
  sampleCounterclaimPetitionData,
  sampleCourtClerkAppealRejectionObjectionData,
  sampleCrossAppealBriefData,
  sampleDefaultJudgmentObjectionWaKhahiPetitionData,
  sampleDefaultJudgmentSecurityDemandRequestData,
  sampleDefendantResidenceJurisdictionObjectionBriefData,
  sampleDocumentForgeryClaimBriefData,
  sampleDocumentInspectionAtRegistryRequestData,
  sampleDocumentSignatureDenialBriefData,
  sampleEnforcementStayDuringWaKhahiRequestData,
  sampleForeignPlaintiffSecurityRequestData,
  sampleForgedDocumentOriginalSubmissionDemandData,
  sampleGroundlessClaimSecurityRequestData,
  sampleHearingSessionAdjournmentConsentRequestData,
  sampleJudgeDisqualificationRecusalRequestData,
  sampleLateWaKhahiPetitionWithJustifiedExcuseData,
  sampleLawyerConflictOfInterestObjectionData,
  sampleLawyerJustifiedAbsenceRequestData,
  sampleLawyerNoAppealAuthorityNoticeData,
  sampleLawyerResignationNoticeRequestData,
  sampleLitigantDeathIncapacitySuspensionBriefData,
  sampleLitigationDamagesPetitionData,
  sampleOathTakingRequestBriefData,
  sampleOfficeManagerPetitionRejectionObjectionData,
  sampleOriginalDocumentsPresentationDemandBriefData,
  samplePetitionDefectRectificationBriefData,
  sampleProvisionalAttachmentCancellationRequestData,
  sampleProvisionalAttachmentDamagesClaimRequestData,
  sampleProvisionalAttachmentExecutionBeforeServiceRequestData,
  sampleRetrialExecutionStayRequestData,
  sampleRetrialPetitionData,
  sampleStayOfProceedingsAnatRequestData,
  sampleSupremeCourtCassationPetitionData,
  sampleSupremeCourtCassationResponseBriefData,
  sampleSupremeCourtExecutionStayRequestData,
  sampleTemporaryInjunctionCancellationRequestData,
  sampleTemporaryInjunctionLiftingBySecurityRequestData,
  sampleTemporaryInjunctionRequestData,
  sampleThirdPartyDefendantResponseBriefData,
  sampleThirdPartyInterventionPetitionData,
  sampleThirdPartyJoinderDeclarationBriefData,
  sampleThirdPartyJoinderPetitionData,
  sampleThirdPartyObjectionExecutionStayRequestData,
  sampleThirdPartyObjectionPetitionData,
  sampleUnknownResidenceNewspaperPublicationRequestData,
  sampleWitnessRebuttalObjectionBriefData,
];
const normalizedSamples = rawSamples.map(normalizeSample);

export function getAllSamples(): SampleDocument[] {
  return normalizedSamples;
}

export function getPublishedSamples(): SampleDocument[] {
  return normalizedSamples.filter((sample) => sample.status === 'published');
}

export function getSampleBySlug(slug: string): SampleDocument | undefined {
  if (!slug) return undefined;
  return normalizedSamples.find((sample) => sample.slug === slug && sample.status === 'published');
}

function mapSampleRow(row: Record<string, unknown>): SampleDocument | null {
  const data = typeof row.data === 'object' && row.data !== null
    ? (row.data as SampleDocument)
    : null;
  if (!data || typeof row.slug !== 'string') return null;

  return {
    ...data,
    slug: row.slug,
    title: typeof row.title === 'string' ? row.title : data.title,
    status: row.status === 'draft' ? 'draft' : 'published',
    category: typeof row.category === 'string' ? row.category : data.category,
    excerpt: typeof row.excerpt === 'string' ? row.excerpt : data.excerpt,
    publishedAt: typeof row.published_at === 'string' ? row.published_at : data.publishedAt,
    updatedAt: typeof row.updated_at === 'string' ? row.updated_at : data.updatedAt,
  };
}

export async function getPublishedSampleListFromDatabase(): Promise<SampleListItem[]> {
  const fallback: SampleListItem[] = allSamplesList.map((item) => ({
    slug: item.slug,
    title: item.title,
    badge: item.badge,
    description: item.description,
    category: item.category,
    href: item.href,
  }));

  if (!isSupabaseConfigured()) return fallback;

  try {
    const { data, error } = await getSupabaseAdmin()
      .from('samples')
      .select('slug,title,status,category,excerpt,data')
      .eq('status', 'published')
      .order('slug', { ascending: true });

    if (error) {
      console.warn('Reading sample list from Supabase fallback:', error.message);
      return fallback;
    }

    const rowsBySlug = new Map((data || []).map((row) => [row.slug, row]));
    return fallback.flatMap((item) => {
      const row = rowsBySlug.get(item.slug);
      if (!row) return [];
      const payload = typeof row.data === 'object' && row.data !== null
        ? (row.data as Record<string, unknown>)
        : {};
      const description = typeof payload.shortDescription === 'string' && payload.shortDescription.trim()
        ? payload.shortDescription
        : typeof row.excerpt === 'string' && row.excerpt.trim() ? row.excerpt : item.description;

      return [{
        ...item,
        title: typeof row.title === 'string' ? row.title : item.title,
        badge: typeof payload.badge === 'string' ? payload.badge : item.badge,
        description,
        category: typeof row.category === 'string' ? row.category : item.category,
        href: `/samples/${item.slug}`,
      }];
    });
  } catch (error) {
    console.warn('Exception in getPublishedSampleListFromDatabase():', error);
    return fallback;
  }
}

export async function getPublishedSampleSlugsFromDatabase(): Promise<Array<{ slug: string }>> {
  if (!isSupabaseConfigured()) return getPublishedSamples().map(({ slug }) => ({ slug }));

  try {
    const { data, error } = await getSupabaseAdmin()
      .from('samples')
      .select('slug')
      .eq('status', 'published')
      .order('slug', { ascending: true });

    if (error) {
      console.warn('Reading sample slugs from Supabase fallback:', error.message);
      return getPublishedSamples().map(({ slug }) => ({ slug }));
    }

    return (data || []).filter((row) => typeof row.slug === 'string').map((row) => ({ slug: row.slug }));
  } catch (error) {
    console.warn('Exception in getPublishedSampleSlugsFromDatabase():', error);
    return getPublishedSamples().map(({ slug }) => ({ slug }));
  }
}

export async function getPublishedSampleIndexFromDatabase(): Promise<Array<{ slug: string; updatedAt?: string }>> {
  if (!isSupabaseConfigured()) {
    return getPublishedSamples().map(({ slug, updatedAt }) => ({ slug, updatedAt }));
  }

  try {
    const { data, error } = await getSupabaseAdmin()
      .from('samples')
      .select('slug,updated_at')
      .eq('status', 'published')
      .order('slug', { ascending: true });

    if (error) {
      console.warn('Reading sample index from Supabase fallback:', error.message);
      return getPublishedSamples().map(({ slug, updatedAt }) => ({ slug, updatedAt }));
    }

    return (data || [])
      .filter((row) => typeof row.slug === 'string')
      .map((row) => ({
        slug: row.slug,
        ...(typeof row.updated_at === 'string' ? { updatedAt: row.updated_at } : {}),
      }));
  } catch (error) {
    console.warn('Exception in getPublishedSampleIndexFromDatabase():', error);
    return getPublishedSamples().map(({ slug, updatedAt }) => ({ slug, updatedAt }));
  }
}

export async function getPublishedSamplesFromDatabase(): Promise<SampleDocument[]> {
  if (!isSupabaseConfigured()) return getPublishedSamples();

  try {
    const { data, error } = await getSupabaseAdmin()
      .from('samples')
      .select('slug,title,status,category,excerpt,data,published_at,updated_at')
      .eq('status', 'published')
      .order('slug', { ascending: true });

    if (error) {
      console.warn('Reading samples from Supabase fallback:', error.message);
      return getPublishedSamples();
    }

    return (data || [])
      .map((row) => mapSampleRow(row as Record<string, unknown>))
      .filter((sample): sample is SampleDocument => Boolean(sample));
  } catch (error) {
    console.warn('Exception in getPublishedSamplesFromDatabase():', error);
    return getPublishedSamples();
  }
}

export async function getSampleBySlugFromDatabase(slug: string): Promise<SampleDocument | undefined> {
  if (!slug) return undefined;
  if (!isSupabaseConfigured()) return getSampleBySlug(slug);

  try {
    const { data, error } = await getSupabaseAdmin()
      .from('samples')
      .select('slug,title,status,category,excerpt,data,published_at,updated_at')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();

    if (error) {
      console.warn('Reading sample by slug from Supabase fallback:', error.message);
      return getSampleBySlug(slug);
    }

    return data ? mapSampleRow(data as Record<string, unknown>) || undefined : undefined;
  } catch (error) {
    console.warn('Exception in getSampleBySlugFromDatabase():', error);
    return getSampleBySlug(slug);
  }
}

export function getSamplesByCategory(category: string): SampleDocument[] {
  if (!category || category === 'همه') return getPublishedSamples();
  return getPublishedSamples().filter((s) => s.category === category);
}

export function getSampleCategories(): string[] {
  return Array.from(SAMPLE_CATEGORIES);
}

export function getRelatedSamples(slug: string, limit = 4): SampleDocument[] {
  const current = getSampleBySlug(slug);
  if (!current) return getPublishedSamples().slice(0, limit);

  // 1. If explicit related samples are defined
  if (current.relatedSamples && current.relatedSamples.length > 0) {
    const explicitList: SampleDocument[] = [];
    for (const rel of current.relatedSamples) {
      if (typeof rel === 'string') {
        const found = getSampleBySlug(rel);
        if (found && found.slug !== slug && found.status === 'published') {
          explicitList.push(found);
        }
      } else if (rel && typeof rel === 'object' && 'href' in rel) {
        const hrefSlug = rel.href.replace('/samples/', '');
        const found = getSampleBySlug(hrefSlug);
        if (found && found.slug !== slug && found.status === 'published') {
          explicitList.push(found);
        }
      }
    }
    if (explicitList.length >= limit) {
      return explicitList.slice(0, limit);
    }
  }

  // 2. Fallback: match by same category
  const sameCategory = getPublishedSamples().filter(
    (s) => s.slug !== slug && s.category === current.category
  );

  // 3. Fallback: other published samples
  const otherSamples = getPublishedSamples().filter(
    (s) => s.slug !== slug && s.category !== current.category
  );

  const combined = [...sameCategory, ...otherSamples];
  return combined.slice(0, limit);
}
