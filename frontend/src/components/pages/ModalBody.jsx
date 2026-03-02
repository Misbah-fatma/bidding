
const ModalBody = ({ filters, handleFilterChange, getUniqueValues }) => {

    return (
        <div className="modal-body small">

            <div className="card border rounded-0 mb-2">
                <div
                    className="card-header py-2 fw-semibold"
                    data-bs-toggle="collapse"
                    data-bs-target="#firstLevel"
                    style={{ cursor: "pointer" }}
                >
                    ▾ Search Criteria First Level
                </div>

                <div id="firstLevel" className="collapse show">
                    <div className="card-body">
                        <div className="row g-3">

                            {/* Project Id */}
                            <div className="col-md-3">
                                <label className="form-label small">Project Id</label>
                                <input
                                    type="text"
                                    name="projectId"
                                    value={filters.projectId}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                    placeholder="Enter Project Id"
                                />
                            </div>

                            {/* Owner */}
                            <div className="col-md-3">
                                <label className="form-label small">Owner</label>
                                <select
                                    name="owner"
                                    value={filters.owner}
                                    onChange={handleFilterChange}
                                    className="form-select form-select-sm"
                                >
                                    <option value="">Select</option>
                                    {getUniqueValues("owner").map((item, index) => (
                                        <option key={index} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Contractor */}
                            <div className="col-md-3">
                                <label className="form-label small">Contractor</label>
                                <select
                                    name="contractor"
                                    value={filters.contractor}
                                    onChange={handleFilterChange}
                                    className="form-select form-select-sm"
                                >
                                    <option value="">Select</option>
                                    {getUniqueValues("contractor").map((item, index) => (
                                        <option key={index} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Type */}
                            <div className="col-md-3">
                                <label className="form-label small">Type</label>
                                <select
                                    name="type"
                                    value={filters.type}
                                    onChange={handleFilterChange}
                                    className="form-select form-select-sm"
                                >
                                    <option value="">Select</option>
                                    {getUniqueValues("type").map((item, index) => (
                                        <option key={index} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* SubType Name */}
                            <div className="col-md-3">
                                <label className="form-label small">SubType Name</label>
                                <select
                                    name="subTypeName"
                                    value={filters.subTypeName}
                                    onChange={handleFilterChange}
                                    className="form-select form-select-sm"
                                >
                                    <option value="">Select</option>
                                    {getUniqueValues("subTypeName").map((item, index) => (
                                        <option key={index} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Section */}
                            <div className="col-md-3">
                                <label className="form-label small">Section</label>
                                <select
                                    name="section"
                                    value={filters.section}
                                    onChange={handleFilterChange}
                                    className="form-select form-select-sm"
                                >
                                    <option value="">Select</option>
                                    {getUniqueValues("section").map((item, index) => (
                                        <option key={index} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Department */}
                            <div className="col-md-3">
                                <label className="form-label small">Department</label>
                                <select
                                    name="department"
                                    value={filters.department}
                                    onChange={handleFilterChange}
                                    className="form-select form-select-sm"
                                >
                                    <option value="">Select</option>
                                    {getUniqueValues("department").map((item, index) => (
                                        <option key={index} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Phase */}
                            <div className="col-md-3">
                                <label className="form-label small">Phase</label>
                                <select
                                    name="phase"
                                    value={filters.phase}
                                    onChange={handleFilterChange}
                                    className="form-select form-select-sm"
                                >
                                    <option value="">Select</option>
                                    {getUniqueValues("phase").map((item, index) => (
                                        <option key={index} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Status */}
                            <div className="col-md-3">
                                <label className="form-label small">Status</label>
                                <select
                                    name="status"
                                    value={filters.status}
                                    onChange={handleFilterChange}
                                    className="form-select form-select-sm"
                                >
                                    <option value="">Select</option>
                                    {getUniqueValues("status").map((item, index) => (
                                        <option key={index} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <div className="card border rounded-0 mb-2">
                <div
                    className="card-header py-2 fw-semibold"
                    data-bs-toggle="collapse"
                    data-bs-target="#secondLevel"
                    style={{ cursor: "pointer" }}
                >
                    ▸ Search Criteria Second Level
                </div>

                <div id="secondLevel" className="collapse">
                    <div className="card-body">

                        <div className="row g-3">

                            {/* Announcement Date From */}
                            <div className="col-md-3">
                                <label className="form-label small">Announcement Date From</label>
                                <input
                                    type="date"
                                    name="announcementDateFrom"
                                    value={filters.announcementDateFrom}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Announcement Date To */}
                            <div className="col-md-3">
                                <label className="form-label small">Announcement Date To</label>
                                <input
                                    type="date"
                                    name="announcementDateTo"
                                    value={filters.announcementDateTo}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Award Date From */}
                            <div className="col-md-3">
                                <label className="form-label small">Award Date From</label>
                                <input
                                    type="date"
                                    name="awardDateFrom"
                                    value={filters.awardDateFrom}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Award Date To */}
                            <div className="col-md-3">
                                <label className="form-label small">Award Date To</label>
                                <input
                                    type="date"
                                    name="awardDateTo"
                                    value={filters.awardDateTo}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Contract Date From */}
                            <div className="col-md-3">
                                <label className="form-label small">Contract Date From</label>
                                <input
                                    type="date"
                                    name="contractDateFrom"
                                    value={filters.contractDateFrom}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Contract Date To */}
                            <div className="col-md-3">
                                <label className="form-label small">Contract Date To</label>
                                <input
                                    type="date"
                                    name="contractDateTo"
                                    value={filters.contractDateTo}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Start Date From */}
                            <div className="col-md-3">
                                <label className="form-label small">Start Date From</label>
                                <input
                                    type="date"
                                    name="startDateFrom"
                                    value={filters.startDateFrom}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Start Date To */}
                            <div className="col-md-3">
                                <label className="form-label small">Start Date To</label>
                                <input
                                    type="date"
                                    name="startDateTo"
                                    value={filters.startDateTo}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Finish Date From */}
                            <div className="col-md-3">
                                <label className="form-label small">Finish Date From</label>
                                <input
                                    type="date"
                                    name="finishDateFrom"
                                    value={filters.finishDateFrom}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Finish Date To */}
                            <div className="col-md-3">
                                <label className="form-label small">Finish Date To</label>
                                <input
                                    type="date"
                                    name="finishDateTo"
                                    value={filters.finishDateTo}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Actual Finish Date From */}
                            <div className="col-md-3">
                                <label className="form-label small">Actual Finish Date From</label>
                                <input
                                    type="date"
                                    name="actualFinishDateFrom"
                                    value={filters.actualFinishDateFrom}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                            {/* Actual Finish Date To */}
                            <div className="col-md-3">
                                <label className="form-label small">Actual Finish Date To</label>
                                <input
                                    type="date"
                                    name="actualFinishDateTo"
                                    value={filters.actualFinishDateTo}
                                    onChange={handleFilterChange}
                                    className="form-control form-control-sm"
                                />
                            </div>

                        </div>


                    </div>
                </div>
            </div>

            {/* ================= THIRD LEVEL ================= */}
            <div className="card border rounded-0">
                <div
                    className="card-header py-2 fw-semibold"
                    data-bs-toggle="collapse"
                    data-bs-target="#thirdLevel"
                    style={{ cursor: "pointer" }}
                >
                    ▸ Search Criteria Third Level
                </div>

                <div id="thirdLevel" className="collapse">
                    <div className="card-body">

                        <div className="row g-3">

                            <div className="col-md-3">
                                <label>Updated Cost From</label>
                                <input className="form-control form-control-sm" />
                            </div>

                            <div className="col-md-3">
                                <label>Updated Cost To</label>
                                <input className="form-control form-control-sm" />
                            </div>

                            <div className="col-md-3">
                                <label>Progress From</label>
                                <input className="form-control form-control-sm" />
                            </div>

                            <div className="col-md-3">
                                <label>Progress To</label>
                                <input className="form-control form-control-sm" />
                            </div>

                            <div className="col-md-3">
                                <label>Planning Progress From</label>
                                <input className="form-control form-control-sm" />
                            </div>

                            <div className="col-md-3">
                                <label>Planning Progress To</label>
                                <input className="form-control form-control-sm" />
                            </div>

                            <div className="col-md-3">
                                <label>Region Name</label>
                                <select className="form-select form-select-sm">
                                    <option>Select</option>
                                </select>
                            </div>

                            <div className="col-md-3">
                                <label>Municipality</label>
                                <select className="form-select form-select-sm">
                                    <option>Select</option>
                                </select>
                            </div>

                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default ModalBody