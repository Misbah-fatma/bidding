import { useNavigate } from "react-router-dom";

const ModalSuccessPop = ({savedContract, setShowSuccessModal}) => {
      const navigate = useNavigate();

  return (
        <div
      className="bg-white shadow"
      style={{
        width: "480px",
        border: "1px solid #dcdcdc"
      }}
    >

      {/* Header */}
      <div
        className="text-white px-4 py-3 d-flex align-items-center justify-content-between"
        style={{ backgroundColor: "#1e3a5f" }}
      >
        <div className="fw-semibold small">
          Contract Saved Successfully
        </div>

        <div
          style={{
            width: "28px",
            height: "28px",
            backgroundColor: "#ffffff22",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px"
          }}
        >
          ✓
        </div>
      </div>

      {/* Body */}
      <div className="px-4 py-4 small">

        <div className="row mb-3">
          <div className="col-5 text-muted">Project Code</div>
          <div className="col-7 fw-semibold">
            {savedContract?.projectCode}
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-5 text-muted">Arabic Name</div>
          <div className="col-7 fw-semibold">
            {savedContract?.arabicName}
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-5 text-muted">Owner</div>
          <div className="col-7 fw-semibold">
            {savedContract?.owner}
          </div>
        </div>

        <div className="row">
          <div className="col-5 text-muted">Created At</div>
          <div className="col-7 fw-semibold">
            {new Date(savedContract?.createdAt).toLocaleString()}
          </div>
        </div>

      </div>

      {/* Footer */}
      <div
        className="d-flex justify-content-end gap-2 px-4 py-3"
        style={{ borderTop: "1px solid #eee" }}
      >
        <button
          className="btn btn-outline-secondary btn-sm rounded-0 px-4"
          onClick={() => setShowSuccessModal(false)}
        >
          Stay Here
        </button>

        <button
          className="btn btn-sm text-white rounded-0 px-4"
          style={{ backgroundColor: "#1e3a5f" }}
          onClick={() => navigate("/")}
        >
          View Contracts
        </button>
      </div>

    </div>
  )
}

export default ModalSuccessPop