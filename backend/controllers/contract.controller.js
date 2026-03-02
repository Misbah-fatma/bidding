import Contract from "../models/contract.model.js";

// CREATE
export const createContract = async (req, res) => {
  try {
    const parsedData = {
      ...req.body,
      locationCoordinates: JSON.parse(req.body.locationCoordinates || "{}"),
      owners: JSON.parse(req.body.owners || "[]")
    };

    const files = req.files?.map(file => ({
      url: file.path,
      public_id: file.filename
    }));

    const contract = await Contract.create({
      ...parsedData,
      documents: files
    });

    res.status(201).json(contract);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL
export const getContracts = async (req, res) => {
  try {
    const contracts = await Contract.find().sort({ createdAt: -1 });
    res.json(contracts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ONE
export const getContract = async (req, res) => {
  try {
    const contract = await Contract.findById(req.params.id);
    res.json(contract);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE
export const updateContract = async (req, res) => {
  try {
    const updated = await Contract.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE
export const deleteContract = async (req, res) => {
  try {
    await Contract.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};




