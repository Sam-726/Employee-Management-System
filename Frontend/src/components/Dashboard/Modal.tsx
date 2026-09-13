import * as React from "react";
import { useState } from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Papa from "papaparse";
import axios from "axios";
import { toast } from "react-toastify";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { API_V1_URL } from "../../api/config";

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  outline: "none",
};

export default function BasicModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
  };

  const uploadCV = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file) {
      toast.error("Please select a file");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results: { data: unknown[] }) => {
        try {
          await axios.post(
            `${API_V1_URL}/employees/upload-csv`,
            { employees: results.data },
            { headers: { "Content-Type": "application/json" } }
          );
          toast.success("Upload completed");
          handleClose();
          setFile(null);
        } catch {
          toast.error("Upload failed");
        }
      },
    });
  };

  return (
    <div>
      <button className="btn-secondary" onClick={handleOpen} type="button">
        Bulk Upload CSV
      </button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="bg-white w-[90vw] max-w-md p-6 rounded-2xl shadow-2xl">
            <h2 className="text-xl font-bold text-slate-800 mb-1">Upload bulk employee data</h2>
            <p className="text-sm text-slate-500 mb-5">CSV files only. Include header columns matching employee fields.</p>

            <form onSubmit={uploadCV} className="space-y-4">
              <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 p-6 cursor-pointer hover:bg-indigo-50">
                <CloudUploadOutlinedIcon className="text-indigo-500" />
                <span className="text-sm font-medium text-slate-700">
                  {file ? file.name : "Choose a CSV file"}
                </span>
                <input type="file" accept=".csv" required onChange={handleFileChange} className="hidden" />
              </label>
              <div className="flex gap-2 justify-end">
                <button type="button" className="btn-secondary" onClick={handleClose}>
                  Cancel
                </button>
                <button className="btn-primary" type="submit">
                  Upload file
                </button>
              </div>
            </form>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
