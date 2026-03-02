import { BsPencil, BsTrash, BsThreeDots } from "react-icons/bs";
import { BsSearch } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import ModalBody from "./pages/ModalBody";
import { HiOutlineMenu } from "react-icons/hi";

const StatusItem = ({ count, label, percent, color }) => {
  return (
    <div className="col text-center">
      <h5 className="fw-bold">{count}</h5>
      <small className="text-muted d-block mb-1">{label}</small>
      <div className="progress-line">
        <div
          className="progress-fill"
          style={{
            width: `${percent}%`,
            backgroundColor: color,
          }}
        />
      </div>
      <small className="text-muted d-block mt-1">
        {percent}%
      </small>
    </div>
  );
};

const GovItem = ({ label, value, suffix = "" }) => (
  <div className="col-md-3 gov-item">
    <div className="gov-label">{label}</div>
    <div className="gov-value">
      {value !== undefined && value !== null
        ? (typeof value === "number"
            ? value.toLocaleString()
            : value) + suffix
        : "-"}
    </div>
  </div>
);

const GovProgress = ({ label, percent }) => (
  <div className="col-md-3 gov-progress-item">
    <div className="gov-progress-label">{label}</div>
    <div className="progress gov-progress">
      <div
        className="progress-bar"
        style={{ width: `${percent || 0}%` }}
      />
    </div>
  </div>
);

const booleanText = (val) => {
  if (val === true) return "✓";
  if (val === false) return "✗";
  return "-";
};

const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toISOString().split("T")[0];
};

export default function ContractTable() {
  const navigate = useNavigate();
  const [showCounts, setShowCounts] = useState(false);
  const [contracts, setContracts] = useState([]);
  const generateStatusData = () => {
    const total = contracts.length;

    const countByStatus = (status) =>
      contracts.filter(c => c.status === status).length;

    const buildItem = (label, color) => {
      const count = countByStatus(label);
      return {
        label: label.toUpperCase(),
        count,
        percent: total ? ((count / total) * 100).toFixed(1) : 0,
        color
      };
    };

    return [
      {
        label: "TOTAL COUNT",
        count: total,
        percent: 100,
        color: "#0d6efd"
      },
      buildItem("Advanced", "#28a745"),
      buildItem("Normal", "#198754"),
      buildItem("Delayed", "#fd7e14"),
      buildItem("Stumbled", "#dc3545"),
      buildItem("Initial Receipt", "#17a2b8"),
      buildItem("Under Withdrawal", "#6f42c1"),
      buildItem("Stopped", "#6c757d")
    ];
  };

  const statusData = generateStatusData();

  useEffect(() => {
    const fetchContracts = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BASEURL}/contracts`,
        );
        setContracts(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchContracts();
  }, []);

  const [filters, setFilters] = useState({
    projectId: "",
    owner: "",
    contractor: "",
    type: "",
    subTypeName: "",
    section: "",
    department: "",
    status: "",
    announcementDateFrom: "",
    announcementDateTo: "",
    awardDateFrom: "",
    awardDateTo: "",
    startDateFrom: "",
    startDateTo: "",
    finishDateFrom: "",
    finishDateTo: "",
    updatedCostFrom: "",
    updatedCostTo: "",
    progressFrom: "",
    progressTo: "",
    regionName: "",
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const filteredContracts = contracts.filter(contract => {

    if (filters.projectId &&
      !contract.projectCode?.toLowerCase().includes(filters.projectId.toLowerCase()))
      return false;

    if (filters.owner && contract.owner !== filters.owner)
      return false;

    if (filters.contractor && contract.contractor !== filters.contractor)
      return false;

    if (filters.type && contract.type !== filters.type)
      return false;

    if (filters.status && contract.status !== filters.status)
      return false;

    if (filters.section && contract.section !== filters.section)
      return false;

    if (filters.regionName && contract.regionName !== filters.regionName)
      return false;

    if (filters.startDateFrom &&
      new Date(contract.startDate) < new Date(filters.startDateFrom))
      return false;

    if (filters.startDateTo &&
      new Date(contract.startDate) > new Date(filters.startDateTo))
      return false;

    if (filters.updatedCostFrom &&
      contract.contractCost < Number(filters.updatedCostFrom))
      return false;

    if (filters.updatedCostTo &&
      contract.contractCost > Number(filters.updatedCostTo))
      return false;

    if (filters.progressFrom &&
      contract.progressPercentage < Number(filters.progressFrom))
      return false;

    if (filters.progressTo &&
      contract.progressPercentage > Number(filters.progressTo))
      return false;

    return true;
  });

  const getUniqueValues = (field) => {
    return [...new Set(
      contracts
        .map(item => item[field])
        .filter(Boolean)
    )];
  };

  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const calculateDateProgress = (startDate, finishDate) => {
  if (!startDate || !finishDate) return 0;

  const start = new Date(startDate).getTime();
  const end = new Date(finishDate).getTime();
  const today = new Date().getTime();

  if (today <= start) return 0;
  if (today >= end) return 100;

  const totalDuration = end - start;
  const elapsed = today - start;

  return Math.round((elapsed / totalDuration) * 100);
};


  return (
    <div className="contract-row mt-16">
      {/* TOP STRIP */}
      <div className="gov-toolbar d-flex justify-content-between align-items-center flex-wrap mt-4 mb-2">

        <div>
          Manage Contracts Execution
        </div>

        <div className="d-flex gap-2 align-items-center">

          <button
            className="gov-btn-dark gov-btn-wide"
            onClick={() => navigate("/add-contract")}
          >
            + Add
          </button>

          <select className="gov-select  gov-btn-wide">
            <option>View 10</option>
            <option>View 25</option>
          </select>

          <button
            className="gov-btn-light gov-btn-wide"
            data-bs-toggle="modal"
            data-bs-target="#searchModal"
          >
            Filter
          </button>

          {/* Search with bordered icon */}
          <div className="gov-search-container d-flex">
            <input
              className="gov-search-input"
              placeholder="Name / Code / Owner"
            />
            <div className="gov-search-icon">
              <BsSearch />
            </div>
          </div>

        </div>


      </div>

      {/* STATUS BUTTON */}
      <div className="card border-1 rounded-0 shadow-sm mb-0">
        <div className="card-body py-2 px-3">
          <button
            className="gov-status-btn"
            onClick={() => setShowCounts(!showCounts)}
          >
            STATUS COUNTS {contracts.length}
            <span className="ms-2">
              {showCounts ? "▲" : "▼"}
            </span>
          </button>
        </div>
        {showCounts && (
          <div className="card-body py-3">
            <div className="row">
              {statusData.map((item, index) => (
                <StatusItem key={index} {...item} />
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="p-2 d-flex justify-content-between align-items-center mt-2">
        {/* LEFT */}
        <button className="gov-btn-light">
          Sort Data
        </button>
        {/* RIGHT */}
        <div className="d-flex gap-2">
          <button className="gov-btn-light">
            BI Reports
          </button>
          <button className="gov-btn-light">
            Average Percentage Of Data Completion 93.2%
          </button>
          <button className="gov-btn-light">
            Reports
          </button>
        </div>
      </div>
      {filteredContracts.map((contract) =>  {
        console.log("Contract:", contract);
      const timelineProgress = calculateDateProgress(
    contract.startDate,
    contract.finishDate
  );
      return (
        <div
          key={contract._id}
          className="card shadow-sm mb-3 border mt-4"
        >
          <div className="card-body py-3">

            <div className="d-flex justify-content-between align-items-center mb-2">

              <div className="d-flex align-items-center gap-2">

                <span className="contract-status">
                  Normal | {timelineProgress}.00 %
                </span>

                <span className="contract-title">
               {contract.projectCode}   <button
                className="icon-btn"
                onClick={() => toggleExpand(contract._id)}
              >
                  <HiOutlineMenu size={12} />
              </button> {contract.arabicName } ||  {contract.section } || Contract
              </span>
              </div>

              <div className="d-flex align-items-center gap-2">

                <span className="gov-progress-badge">
                  Projects Data Complete Details {contract.progressPercentage || 0} %
                </span>

                <button className="icon-btn">
                  <BsPencil size={12} />
                </button>

                <button className="icon-btn">
                  <BsTrash size={12} />
                </button>

                <button className="icon-btn">
                  <BsThreeDots size={12} />
                </button>

              </div>
            </div>

            {/* DATA GRID */}
            <div className="row g-2">

              <div className="col-md-2">
                <div className="contract-label">Cost</div>
                <div className="contract-value">
                  {contract.contractCost?.toLocaleString()} SR
                </div>
              </div>

              <div className="col-md-2">
                <div className="contract-label">Estimate Duration</div>
                <div className="contract-value">
                  {contract.estimateDuration} day
                </div>
              </div>

              <div className="col-md-2">
                <div className="contract-label">Start date</div>
                <div className="contract-value">
                  {contract.startDate
                    ? new Date(contract.startDate).toISOString().split("T")[0]
                    : "-"}
                </div>
              </div>

              <div className="col-md-2">
                <div className="contract-label">Finish date</div>
                <div className="contract-value">
                  {contract.finishDate
                    ? new Date(contract.finishDate).toISOString().split("T")[0]
                    : "-"}
                </div>
              </div>

              <div className="col-md-2">
                <div className="contract-label">Project Code</div>
                <div className="contract-value">
                  {contract.projectCode}
                </div>
              </div>

              <div className="col-md-1">
                <div className="contract-label">Contractor</div>
                <div className="contract-value">
                  {contract.contractor}
                </div>
              </div>

              <div className="col-md-1">
                <div className="contract-label">Owner</div>
                <div className="contract-value">
                  {contract.owner}
                </div>
              </div>

            </div>
          </div>
{expandedId === contract._id && (
  <div className="gov-expanded border-top pt-3 mt-2">

    {/* ================= ROW 1 ================= */}
    <div className="row gov-row">

      <GovItem label="Cost based on BOQ" value={contract.costBasedOnBOQ} suffix=" SR" />
      <GovItem label="Elapsed Time" value={contract.expectedDuration} suffix=" day" />
      <GovItem label="Discount" value={contract.discountOfferPercent} suffix=" %" />
      <GovItem label="Contract VAT (%)" value={contract.contractVatPercent} suffix=" %" />

    </div>

    {/* ================= ROW 2 ================= */}
    <div className="row gov-row">

      <GovItem label="Payment Amount Due BOQ" value={contract.expectedCost} suffix=" SR" />
      <GovItem label="Payment Amount Due Final" value={contract.contractCost} suffix=" SR" />
      <GovItem label="Subtype Name" value={contract.subTypeName} />
      <GovItem label="Supervision Engineer" value={contract.supervisionEngineer} />

    </div>

    {/* ================= ROW 3 ================= */}
    <div className="row gov-row">

      <GovItem label="Department" value={contract.department} />
      <GovItem label="Type" value={contract.type} />
      <GovItem label="Section" value={contract.section} />
      <GovItem label="Contract Number" value={contract.contractNumber} />

    </div>

    {/* ================= ROW 4 ================= */}
    <div className="row gov-row">

      <GovItem label="Added By" value={contract.createdBy} />
      <GovItem label="Contract Date" value={formatDate(contract.contractDate)} />
      <GovItem label="Code Link Financial" value={contract.codeLinkFinancial} />
      <GovItem label="Code Etimad" value={contract.codeEtimad} />

    </div>

    {/* ================= ROW 5 ================= */}
    <div className="row gov-row">

      <GovItem label="Budget Approving Date" value={formatDate(contract.budgetApprovingDate)} />
      <GovItem label="Award Date" value={formatDate(contract.awardDate)} />
      <GovItem label="Actual Finish Date" value={formatDate(contract.actualFinishDate)} />
      <GovItem label="Is Financial Relationship?" value={booleanText(contract.isFinancialRelationship)} />

    </div>

    {/* ================= PROGRESS SECTION ================= */}
    <div className="row gov-progress-row mt-4">

      <GovProgress
        label="Real Achievement"
        percent={timelineProgress}
      />

      <GovProgress
        label="Achievement Is Actually Exchangeable"
        percent={30}
      />

      <GovProgress
        label="Planned Accomplishment Timetables"
        percent={50}
      />

      <GovProgress
        label="Financial Achievement Certified Payments"
        percent={70}
      />

    </div>

  </div>
)}
        </div>
      )})}
      <div
        className="modal fade"
        id="searchModal"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-xl modal-dialog-centered">
          <div className="modal-content rounded-0">

            {/* HEADER */}
            <div className="modal-header py-2 border-bottom">
              <h6 className="modal-title fw-semibold">
                Fast Search
              </h6>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            {/* BODY */}

            <ModalBody
              filters={filters}
              handleFilterChange={handleFilterChange}
              contracts={contracts}
              getUniqueValues={getUniqueValues}
            />

            {/* FOOTER */}
            <div className="modal-footer py-2">

              <button
                type="button"
                className="btn btn-primary btn-sm"
              >
                Search
              </button>

              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
