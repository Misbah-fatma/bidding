import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import axios from "axios";
import Select from "react-select";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import ModalSuccessPop from "./pages/ModalSuccessPop";
import FormInput from "./pages/FormInput";
import DateInput from "./pages/DateInput";
import TextArea from "./pages/TextArea";

export default function AddContract() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [savedContract, setSavedContract] = useState(null);
  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setFormData(prev => ({
          ...prev,
          locationCoordinates: {
            lat: e.latlng.lat,
            lng: e.latlng.lng
          }
        }));
      }
    });

    return formData.locationCoordinates.lat ? (
      <Marker position={[
        formData.locationCoordinates.lat,
        formData.locationCoordinates.lng
      ]} />
    ) : null;
  };

  const steps = [
    { id: 1, label: "Basic Data", icon: "bi-file-earmark-text" },
    { id: 2, label: "Advanced Data", icon: "bi-clipboard-check" },
    { id: 3, label: "Based Entities", icon: "bi-journal-text" },
    { id: 4, label: "Extra Data", icon: "bi-folder2-open" },
    { id: 5, label: "Components Owners Data", icon: "bi-geo-alt" },
  ];

  const typeOptions = [
    { value: "Budget", label: "Budget | باب الميزانية" },
    { value: "Maintenance", label: "Maintenance and Operation | باب التشغيل" },
    { value: "Mubadarat", label: "Mubadarat | مبادرات" },
  ];

  const subTypeOptions = [
    { value: "roads", label: "Roads" },
    { value: "buildings", label: "Buildings" },
    { value: "drainage", label: "Rain water drainage" },
  ];

  const contractorOptions = [
    { value: "idbaa", label: "Idbaa Holding Company for Contracting" },
    { value: "almuhadi", label: "Al-muhadi Consulting Engineers" },
    { value: "nahda", label: "Al Nahda Almasia General Contracting Est" },
  ];

  const engineerOptions = [
    { value: "eng1", label: "Consultant of the municipality of Al Lahaba" },
    { value: "eng2", label: "Consultant of Olye Village Governorate" },
  ];

  const cityOptions = [
    { value: "ras_tanora", label: "Ras Tanura Governorate | ras tanora" },
    { value: "nairiyah", label: "Nu'airiya Governorate | nairiyah" },
    { value: "alguliab", label: "Nu'airiya Governorate | Alguliab" },
  ];

  const ownerOptions = [
    { value: "qatif", label: "Qatif" },
    { value: "dammam", label: "Dammam" },
  ];

  const regionOptions = [
    { value: "eastern", label: "Eastern Region" },
    { value: "riyadh", label: "Riyadh Region" },
  ];

  const [formData, setFormData] = useState({
    /* BASIC */
    projectCode: "",
    codeLinkFinancial: "",
    codeAfterMerge: "",
    codeEtimad: "",
    secondaryCode: "",
    budgetApprovingYear: "",
    arabicName: "",
    englishName: "",

    /* ADVANCED */
    expectedDuration: "",
    estimateDuration: "",
    originalDuration: "",
    studyCost: "",
    costBasedOnBOQ: "",
    expectedCost: "",
    contractCost: "",

    /* DATES */
    awardDate: "",
    startDate: "",
    finishDate: "",

    /* BASED */
    type: "",
    department: "",
    owner: "",

    /* EXTRA */
    section: "",
    hasStudy: false,
    isYearPlan: false,
    haveProject: false,
    isFinancialRelationship: false,

    financialRelationshipCost: "",
    contractNumber: "",

    /* MAP */
    locationCoordinates: {
      lat: null,
      lng: null
    },

    /* OWNERS */
    owners: []
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSave = async () => {
    try {
      const formPayload = new FormData();

      // Append normal fields
      Object.keys(formData).forEach(key => {

        if (key === "documents") return;

        if (typeof formData[key] === "object" && formData[key] !== null) {
          formPayload.append(key, JSON.stringify(formData[key]));
        } else {
          formPayload.append(key, formData[key]);
        }

      });

      // Append files
      formData.documents?.forEach(file => {
        formPayload.append("documents", file);
      });

      const response = await axios.post(
         `${import.meta.env.VITE_BASEURL}/contracts`,
        formPayload,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      setSavedContract(response.data);
      setShowSuccessModal(true);

    } catch (error) {
      console.error(error);
    }
  };


  return (
    <div>
      <div className="container-fluid p-4 bg-light min-vh-100">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-bold">Manage Contracts Execution</h5>
          <div>
            <button className="btn btn-primary btn-sm me-2">Save</button>
            <button className="btn btn-secondary btn-sm me-2">
              Save and Back
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Stepper */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">

              {steps.map((s, index) => (
                <React.Fragment key={s.id}>
                  <div
                    className={`text-center ${step === s.id ? "text-primary fw-bold" : "text-muted"
                      }`}
                    style={{ width: "18%" }}
                  >
                    <div
                      className={`rounded-circle mx-auto mb-2 d-flex align-items-center justify-content-center ${step === s.id
                          ? "bg-primary text-white"
                          : "bg-light border"
                        }`}
                      style={{ width: 50, height: 50 }}
                    >
                      <i className={`bi ${s.icon}`}></i>
                    </div>
                    <small>{s.label}</small>
                  </div>

                  {index !== steps.length - 1 && (
                    <div className="flex-fill border-top mx-2"></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
        {step === 1 && (
          <div className="card shadow-sm">
            <div className="card-header bg-white fw-bold">
              Basic Data
            </div>

            <div className="card-body">

              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label">Project Code</label>
                  <input
                    name="projectCode"
                    value={formData.projectCode}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Code Link Financial</label>
                  <input
                    name="codeLinkFinancial"
                    value={formData.codeLinkFinancial}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Code After Merge</label>
                  <input
                    name="codeAfterMerge"
                    value={formData.codeAfterMerge}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Code Etimad</label>
                  <input
                    name="codeEtimad"
                    value={formData.codeEtimad}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Secondary Code</label>
                  <input
                    name="secondaryCode"
                    value={formData.secondaryCode}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Budget Approving Year</label>
                  <select
                    name="budgetApprovingYear"
                    value={formData.budgetApprovingYear}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="">Select an option</option>
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Arabic Name</label>
                  <input
                    name="arabicName"
                    value={formData.arabicName}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">English Name</label>
                  <input
                    name="englishName"
                    value={formData.englishName}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

              </div>

              {/* Next Button */}
              <div className="text-end mt-4">
                <button
                  className="btn btn-primary btn-sm rounded-0 px-4"
                  style={{ backgroundColor: "#1e3a5f", borderColor: "#1e3a5f" }}
                  onClick={() => setStep(prev => prev + 1)}
                >
                  NEXT ▶
                </button>
              </div>

            </div>
          </div>
        )}

        {/* FORM SECTION */}
        {step === 2 && (
          <div className="card border rounded-0 shadow-sm mt-3">

            <div
              className="card-header text-white py-2 small fw-semibold"
              style={{ backgroundColor: "#1e3a5f" }}
            >
              Advanced Data
            </div>

            <div className="card-body bg-light small">

              <div className="row g-3">

                <div className="col-md-6">

                  <FormInput label="Expected Duration" name="expectedDuration" unit="day" value={formData.expectedDuration} onChange={handleChange} />
                  <FormInput label="Estimate Duration" name="estimateDuration" unit="day" value={formData.estimateDuration} onChange={handleChange} />
                  <FormInput label="Study Cost" name="studyCost" unit="SR" value={formData.studyCost} onChange={handleChange} />
                  <FormInput label="Cost based on BOQ" name="costBasedOnBOQ" unit="SR" value={formData.costBasedOnBOQ} onChange={handleChange} />
                  <FormInput label="Discount Offer (%)" name="discountOfferPercent" unit="%" value={formData.discountOfferPercent} onChange={handleChange} />
                  <FormInput label="Discount Offer Amount" name="discountOfferAmount" unit="SR" value={formData.discountOfferAmount} onChange={handleChange} />
                  <FormInput label="BOQ Have VAT (%)" name="boqVatPercent" unit="%" value={formData.boqVatPercent} onChange={handleChange} />
                  <FormInput label="Contract VAT (%)" name="contractVatPercent" unit="%" value={formData.contractVatPercent} onChange={handleChange} />

                </div>

                <div className="col-md-6">

                  <FormInput label="Original Duration" name="originalDuration" unit="day" value={formData.originalDuration} onChange={handleChange} />
                  <FormInput label="Expected Cost" name="expectedCost" unit="SR" value={formData.expectedCost} onChange={handleChange} />
                  <FormInput label="Contract Cost" name="contractCost" unit="SR" value={formData.contractCost} onChange={handleChange} />
                  <FormInput label="Discount Down Payment (%)" name="discountDownPaymentPercent" unit="%" value={formData.discountDownPaymentPercent} onChange={handleChange} />
                  <FormInput label="Discount Down Payment Amount" name="discountDownPaymentAmount" unit="SR" value={formData.discountDownPaymentAmount} onChange={handleChange} />

                </div>

              </div>

              <div
                className="mt-4 text-white py-2 px-2 small fw-semibold"
                style={{ backgroundColor: "#1e3a5f" }}
              >
                Workflow Dates
              </div>

              <div className="mt-3 row g-3">

                <div className="col-md-6">
                  <DateInput label="Budget Approving Date" name="budgetApprovingDate" value={formData.budgetApprovingDate} onChange={handleChange} />
                  <DateInput label="Announcement Date" name="announcementDate" value={formData.announcementDate} onChange={handleChange} />
                  <DateInput label="Tender Bid Evaluation Date" name="tenderBidEvaluationDate" value={formData.tenderBidEvaluationDate} onChange={handleChange} />
                  <DateInput label="Link Request Date" name="linkRequestDate" value={formData.linkRequestDate} onChange={handleChange} />
                  <DateInput label="Award Date" name="awardDate" value={formData.awardDate} onChange={handleChange} />
                  <DateInput label="Start Date" name="startDate" value={formData.startDate} onChange={handleChange} />
                </div>

                <div className="col-md-6">
                  <DateInput label="Study Approving Date" name="studyApprovingDate" value={formData.studyApprovingDate} onChange={handleChange} />
                  <DateInput label="Tender Bid Submitting Date" name="tenderBidSubmittingDate" value={formData.tenderBidSubmittingDate} onChange={handleChange} />
                  <DateInput label="Tender Bid Transmittal Date" name="tenderBidTransmittalDate" value={formData.tenderBidTransmittalDate} onChange={handleChange} />
                  <DateInput label="Link Actual Request Date" name="linkActualRequestDate" value={formData.linkActualRequestDate} onChange={handleChange} />
                  <DateInput label="Finish Date" name="finishDate" value={formData.finishDate} onChange={handleChange} />
                  <DateInput label="Actual Finish Date" name="actualFinishDate" value={formData.actualFinishDate} onChange={handleChange} />
                </div>

              </div>

              <div className="d-flex justify-content-between mt-4">
                <button
                  className="btn btn-outline-secondary btn-sm rounded-0 px-4"
                  onClick={() => setStep(prev => prev - 1)}
                >
                  ◀ BACK
                </button>

                <button
                  className="btn btn-primary btn-sm rounded-0 px-4"
                  style={{ backgroundColor: "#1e3a5f", borderColor: "#1e3a5f" }}
                  onClick={() => setStep(prev => prev + 1)}
                >
                  NEXT ▶
                </button>
              </div>

            </div>
          </div>
        )}


        {step === 3 && (
          <div className="card border rounded-0 shadow-sm mt-3">

            <div className="card-header bg-white border-bottom py-2 fw-semibold small">
              Based Entities
            </div>

            <div className="card-body">

              <div className="row g-3">

                {/* LEFT COLUMN */}
                <div className="col-md-6">

                  <div className="mb-3">
                    <label className="form-label small">Type</label>
                    <Select
                      options={typeOptions}
                      value={typeOptions.find(o => o.value === formData.type)}
                      onChange={(selected) =>
                        setFormData(prev => ({
                          ...prev,
                          type: selected?.value || ""
                        }))
                      }
                      placeholder="Select"
                      isSearchable
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small">Department</label>
                    <Select
                      options={[]}
                      placeholder="Select"
                      isSearchable
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small">Contractor</label>
                    <Select
                      options={contractorOptions}
                      value={contractorOptions.find(o => o.value === formData.contractor)}
                      onChange={(selected) =>
                        setFormData(prev => ({
                          ...prev,
                          contractor: selected?.value || ""
                        }))
                      }
                      placeholder="Select"
                      isSearchable
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small">Supervision Engineer</label>
                    <Select
                      options={engineerOptions}
                      value={engineerOptions.find(o => o.value === formData.supervisionEngineer)}
                      onChange={(selected) =>
                        setFormData(prev => ({
                          ...prev,
                          supervisionEngineer: selected?.value || ""
                        }))
                      }
                      placeholder="Select"
                      isSearchable
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small">The City</label>
                    <Select
                      options={cityOptions}
                      value={cityOptions.find(o => o.value === formData.city)}
                      onChange={(selected) =>
                        setFormData(prev => ({
                          ...prev,
                          city: selected?.value || ""
                        }))
                      }
                      placeholder="Select"
                      isSearchable
                    />
                  </div>

                </div>

                {/* RIGHT COLUMN */}
                <div className="col-md-6">

                  <div className="mb-3">
                    <label className="form-label small">SubType Name</label>
                    <Select
                      options={subTypeOptions}
                      value={subTypeOptions.find(o => o.value === formData.subTypeName)}
                      onChange={(selected) =>
                        setFormData(prev => ({
                          ...prev,
                          subTypeName: selected?.value || ""
                        }))
                      }
                      placeholder="Select"
                      isSearchable
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small">استشاري الدراسات</label>
                    <Select
                      options={engineerOptions}
                      placeholder="Select"
                      isSearchable
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small">Owner</label>
                    <Select
                      options={ownerOptions}
                      value={ownerOptions.find(o => o.value === formData.owner)}
                      onChange={(selected) =>
                        setFormData(prev => ({
                          ...prev,
                          owner: selected?.value || ""
                        }))
                      }
                      placeholder="Select"
                      isSearchable
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small">Region Name</label>
                    <Select
                      options={regionOptions}
                      value={regionOptions.find(o => o.value === formData.regionName)}
                      onChange={(selected) =>
                        setFormData(prev => ({
                          ...prev,
                          regionName: selected?.value || ""
                        }))
                      }
                      placeholder="Select"
                      isSearchable
                    />
                  </div>

                </div>

              </div>

              <div className="d-flex justify-content-between mt-4">

                <button
                  className="btn btn-outline-secondary btn-sm rounded-0 px-4"
                  onClick={() => setStep(prev => prev - 1)}
                >
                  ◀ BACK
                </button>

                <button
                  className="btn btn-primary btn-sm rounded-0 px-4"
                  style={{ backgroundColor: "#1e3a5f", borderColor: "#1e3a5f" }}
                  onClick={() => setStep(prev => prev + 1)}
                >
                  NEXT ▶
                </button>

              </div>

            </div>
          </div>
        )}

        {step === 4 && (
          <>
            <div className="mb-3 fw-bold text-primary border-bottom pb-2">
              Extra Data
            </div>

            <div className="row align-items-center mb-4">

              <div className="col-md-4">
                <label className="form-label">Section</label>
                <select
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                  className="form-select border-danger"
                >
                  <option value="">Select</option>
                  <option value="Section 1">Section 1</option>
                  <option value="Section 2">Section 2</option>
                </select>
              </div>

              <div className="col-md-8 d-flex gap-4 flex-wrap mt-3 mt-md-0">

                <div className="form-check">
                  <input
                    type="checkbox"
                    name="hasStudy"
                    checked={formData.hasStudy}
                    onChange={handleChange}
                    className="form-check-input"
                  />
                  <label className="form-check-label">Has Study</label>
                </div>

                <div className="form-check">
                  <input
                    type="checkbox"
                    name="isYearPlan"
                    checked={formData.isYearPlan}
                    onChange={handleChange}
                    className="form-check-input"
                  />
                  <label className="form-check-label">Is Year Plan</label>
                </div>

                <div className="form-check">
                  <input
                    type="checkbox"
                    name="haveProject"
                    checked={formData.haveProject}
                    onChange={handleChange}
                    className="form-check-input"
                  />
                  <label className="form-check-label">Have Project?</label>
                </div>

                <div className="form-check">
                  <input
                    type="checkbox"
                    name="isFinancialRelationship"
                    checked={formData.isFinancialRelationship}
                    onChange={handleChange}
                    className="form-check-input"
                  />
                  <label className="form-check-label">Is Financial Relationship?</label>
                </div>

              </div>
            </div>

            <div className="row g-3">

              <div className="col-md-6">

                <FormInput
                  label="Financial Relationship Cost?"
                  name="financialRelationshipCost"
                  unit="SR"
                  value={formData.financialRelationshipCost}
                  onChange={handleChange}
                />

                <FormInput
                  label="Contract Number"
                  name="contractNumber"
                  value={formData.contractNumber}
                  onChange={handleChange}
                />

                <TextArea
                  label="Purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                />

                <TextArea
                  label="Relationship With Projects"
                  name="relationshipWithProjects"
                  value={formData.relationshipWithProjects}
                  onChange={handleChange}
                />

                <TextArea
                  label="Description (Arabic)"
                  name="descriptionArabic"
                  value={formData.descriptionArabic}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6">

                <FormInput
                  label="Review Days"
                  name="reviewDays"
                  unit="day"
                  value={formData.reviewDays}
                  onChange={handleChange}
                />

                <DateInput
                  label="Contract Date"
                  name="contractDate"
                  value={formData.contractDate}
                  onChange={handleChange}
                />

                <TextArea
                  label="Justifications"
                  name="justifications"
                  value={formData.justifications}
                  onChange={handleChange}
                />

                <TextArea
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />

              </div>

            </div>

            <div className="mt-3">
              <button className="btn btn-outline-primary btn-sm rounded-0">
                + Add Location
              </button>
            </div>

            <div className="mt-3 border p-2">

              <MapContainer
                center={[24.7136, 46.6753]} // Saudi center
                zoom={6}
                style={{ height: "300px", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <LocationMarker
                  setCoordinates={(coords) =>
                    setFormData(prev => ({
                      ...prev,
                      locationCoordinates: {
                        lat: coords.lat,
                        lng: coords.lng
                      }
                    }))
                  }
                />
              </MapContainer>

              <div className="d-flex justify-content-between align-items-center mt-2">

                <small className="text-muted">
                  {formData.locationCoordinates.lat
                    ? `Selected: ${formData.locationCoordinates.lat.toFixed(4)}, ${formData.locationCoordinates.lng.toFixed(4)}`
                    : "Click on the map to select location"}
                </small>

                <button
                  className="btn btn-outline-secondary btn-sm rounded-0"
                  onClick={() =>
                    setFormData(prev => ({
                      ...prev,
                      locationCoordinates: { lat: null, lng: null }
                    }))
                  }
                >
                  Clear Location
                </button>

              </div>


            </div>


            <div className="d-flex justify-content-between mt-4">
              <button
                className="btn btn-outline-secondary btn-sm rounded-0 px-4"
                onClick={() => setStep(prev => prev - 1)}
              >
                ◀ BACK
              </button>

              <button
                className="btn btn-primary btn-sm rounded-0 px-4"
                style={{ backgroundColor: "#1e3a5f", borderColor: "#1e3a5f" }}
                onClick={() => setStep(prev => prev + 1)}
              >
                NEXT ▶
              </button>
            </div>

          </>
        )}

        {step === 5 && (
          <>
            <div className="gov-section-title mb-3">
              Components Owners Data
            </div>

            <div className="gov-card p-4 bg-white">

              <div className="row g-3">

                {/* FILE UPLOAD SECTION */}
                <div className="col-12">

                  <label className="form-label small fw-semibold">
                    Upload Documents
                  </label>
                  <input
                    type="file"
                    multiple
                    className="form-control form-control-sm rounded-0"
                    onChange={(e) => {
                      console.log("Selected Files:", e.target.files);

                      setFormData(prev => ({
                        ...prev,
                        documents: Array.from(e.target.files)
                      }));
                    }}
                  />
                  {/* File Preview */}
                  {formData.documents?.length > 0 && (
                    <div className="mt-3 border p-2 small bg-light">

                      {formData.documents.map((file, index) => (
                        <div
                          key={index}
                          className="d-flex justify-content-between align-items-center border-bottom py-1"
                        >
                          <span>{file.name}</span>
                          <span className="text-muted">
                            {(file.size / 1024).toFixed(1)} KB
                          </span>
                        </div>
                      ))}

                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Buttons */}
            <div className="d-flex justify-content-between mt-4">

              <button
                className="btn btn-sm rounded-0 px-4 text-white"
                style={{ backgroundColor: "#1e3a5f", borderColor: "#1e3a5f" }}
                onClick={() => setStep(step - 1)}
              >
                ◀ BACK
              </button>

              <div className="d-flex gap-2">

                <button
                  className="btn btn-sm rounded-0 px-4 text-white"
                  style={{ backgroundColor: "#1e3a5f", borderColor: "#1e3a5f" }}
                  onClick={handleSave}
                >
                  Save
                </button>

                <button
                  className="btn btn-sm rounded-0 px-4 text-white"
                  style={{ backgroundColor: "#1e3a5f", borderColor: "#1e3a5f" }}
                  onClick={() => {
                    handleSave();
                    navigate("/");
                  }}
                >
                  Save and Back
                </button>

                <button
                  className="btn btn-outline-secondary btn-sm rounded-0 px-4"
                  onClick={() => navigate("/")}
                >
                  Cancel
                </button>

              </div>

            </div>

          </>
        )}
      </div>
      {showSuccessModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            backgroundColor: "rgba(0,0,0,0.25)",
            zIndex: 1050
          }}
        >
          <ModalSuccessPop savedContract={savedContract} setShowSuccessModal={setShowSuccessModal} />

        </div>
      )}
    </div>
  );
}
