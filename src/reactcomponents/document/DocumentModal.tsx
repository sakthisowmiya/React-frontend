import { Modal, Button, Form } from "react-bootstrap";
import { useState, useEffect } from "react";
import { addDocument } from "../../services/documentService";

interface Props {
    show: boolean;
    onHide: () => void;
    onSave: () => void;
    clientId: number;
    currentFolderId: number | null;
}

const DocumentModal = ({ show, onHide, onSave, clientId, currentFolderId }: Props) => {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (show) {
            setFile(null);
        }
    }, [show]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];

            // Validate PDF file
            if (selectedFile.type !== 'application/pdf') {
                alert("Please select a PDF file only");
                e.target.value = '';
                return;
            }

            setFile(selectedFile);
        }
    };

    const handleSave = async () => {
        if (!file) {
            alert("Please select a file");
            return;
        }

        try {
            setLoading(true);

            const reader = new FileReader();
            reader.onload = async () => {
                const base64 = reader.result as string;
                const base64Data = base64.split(',')[1];

                const document = {
                    clientId,
                    documentName: file.name,
                    folderId: currentFolderId || undefined,
                    fileBase64: base64Data,
                    contentType: file.type,
                };

                try {
                    await addDocument(document);
                    onSave();
                    onHide();
                } catch (err) {
                    console.error("Error uploading:", err);
                    alert("Failed to upload document");
                } finally {
                    setLoading(false);
                }
            };

            reader.onerror = () => {
                alert("Failed to read file");
                setLoading(false);
            };

            reader.readAsDataURL(file);
        } catch (error) {
            console.error("Error uploading document:", error);
            alert("Failed to upload document");
            setLoading(false);
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Upload PDF File</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Select PDF File *</Form.Label>
                        <Form.Control
                            type="file"
                            onChange={handleFileChange}
                            accept=".pdf,application/pdf"
                        />
                        {file && (
                            <small className="text-success d-block mt-2">
                                ? Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)
                            </small>
                        )}
                        <small className="text-muted d-block mt-1">
                            Only PDF files are allowed
                        </small>
                    </Form.Group>
                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onHide} disabled={loading}>
                    Cancel
                </Button>
                <Button
                    variant="primary"
                    onClick={handleSave}
                    disabled={loading || !file}
                >
                    {loading ? "Uploading..." : "Upload"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default DocumentModal;