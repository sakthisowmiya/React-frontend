/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal, Button, Form } from "react-bootstrap";
import { useState, useEffect } from "react";
import { addFolder, updateFolder } from "../../services/documentService";
import { DocumentFolder, DocumentItem } from "./document.types";

interface Props {
    show: boolean;
    onHide: () => void;
    onSave: () => void;
    clientId: number;
    currentFolderId: number | null;
    selectedFolder?: DocumentItem | null;
}

const FolderModal = ({ show, onHide, onSave, clientId, currentFolderId, selectedFolder }: Props) => {
    const [folderName, setFolderName] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (show) {
            if (selectedFolder) {
                setFolderName(selectedFolder.name);
            } else {
                setFolderName("");
            }
        }
    }, [show, selectedFolder]);

    const handleSave = async () => {
        if (folderName.trim() === "") {
            alert("Please enter a folder name");
            return;
        }

        try {
            setLoading(true);

            if (selectedFolder) {
                // Update existing folder
                const folder: DocumentFolder = {
                    id: selectedFolder.id,
                    clientId,
                    folderName: folderName.trim(),
                    parentFolderId: selectedFolder.parentFolderId,
                };
                await updateFolder(folder);
            } else {
                // Create new folder
                const folder: DocumentFolder = {
                    clientId,
                    folderName: folderName.trim(),
                    parentFolderId: currentFolderId,
                };
                await addFolder(folder);
            }

            onSave();
            onHide();
        } catch (error: any) {
            console.error("Error saving folder:", error);
            alert(`Failed to save folder: ${error.response?.data?.message || error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>{selectedFolder ? "Edit Folder" : "Add Folder"}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>
                    <Form.Group>
                        <Form.Label>Folder Name *</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter folder name"
                            value={folderName}
                            onChange={(e) => setFolderName(e.target.value)}
                            autoFocus
                        />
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
                    disabled={loading || folderName.trim() === ""}
                >
                    {loading ? "Saving..." : selectedFolder ? "Update" : "Create Folder"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default FolderModal;