import {
    Table,
    Button,
    Container,
    Breadcrumb,
    Form,
    Pagination,
} from "react-bootstrap";
import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
    getCurrentFolderItems,
    deleteDocument,
    deleteFolder,
    downloadDocument,
} from "../../services/documentService";
import DocumentModal from "./DocumentModal";
import FolderModal from "./FolderModal";
import { Folder, FileText, Trash, Edit, ArrowUpDown } from "lucide-react";
import { DocumentItem, BreadcrumbItem } from "./document.types";

type SortField = "name" | "size" | "date";
type SortOrder = "asc" | "desc";

const DocumentManagement = () => {
    const { clientId } = useParams<{ clientId: string }>();
    const location = useLocation();
    const navigate = useNavigate();
    const clientName = location.state?.clientName || "Client";

    const [items, setItems] = useState<DocumentItem[]>([]);
    const [search, setSearch] = useState("");
    const [showDocumentModal, setShowDocumentModal] = useState(false);
    const [showFolderModal, setShowFolderModal] = useState(false);
    const [selectedFolder, setSelectedFolder] = useState<DocumentItem | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [currentFolderId, setCurrentFolderId] = useState<number | null>(null);
    const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([
        { id: null, name: "Root" },
    ]);
    const [sortField, setSortField] = useState<SortField>("name");
    const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
    const itemsPerPage = 10;

    useEffect(() => {
        if (clientId) {
            loadItems();
        }
    }, [clientId, currentFolderId]);

    const loadItems = async () => {
        if (!clientId) return;
        const data = await getCurrentFolderItems(
            parseInt(clientId),
            currentFolderId
        );
        setItems(data);
    };

    const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortOrder("asc");
        }
    };

    const sortedItems = [...filteredItems].sort((a, b) => {
        if (a.type !== b.type) {
            return a.type === "folder" ? -1 : 1;
        }

        let comparison = 0;

        switch (sortField) {
            case "name":
                comparison = a.name.localeCompare(b.name);
                break;
            case "size": {
                const sizeA = a.fileSize || 0;
                const sizeB = b.fileSize || 0;
                comparison = sizeA - sizeB;
                break;
            }
            case "date": {
                const dateA = new Date(a.createdOn || 0).getTime();
                const dateB = new Date(b.createdOn || 0).getTime();
                comparison = dateA - dateB;
                break;
            }
        }

        return sortOrder === "asc" ? comparison : -comparison;
    });

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = sortedItems.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(sortedItems.length / itemsPerPage);

    useEffect(() => {
        setCurrentPage(1);
    }, [search, sortField, sortOrder, currentFolderId]);

    const handleDelete = async (item: DocumentItem) => {
        if (window.confirm(`Delete this ${item.type}?`)) {
            try {
                if (item.type === "folder") {
                    await deleteFolder(item.id);
                } else {
                    await deleteDocument(item.id);
                }
                loadItems();
            } catch (error) {
                console.error("Delete error:", error);
                alert("Failed to delete item");
            }
        }
    };

    const handleDownload = async (item: DocumentItem) => {
        if (item.type === "file") {
            try {
                const response = await downloadDocument(item.id);
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement("a");
                link.href = url;
                link.setAttribute("download", item.name);
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(url);
            } catch (error) {
                console.error("Download failed:", error);
                alert("Failed to download file");
            }
        }
    };

    const handleDocumentClick = (document: DocumentItem) => {
        // Navigate to full-page PDF viewer
        navigate(`/clients/${clientId}/documents/${document.id}/view`, {
            state: {
                documentName: document.name,
                clientName,
                breadcrumbs,
            },
        });
    };

    const handleFolderClick = async (folder: DocumentItem) => {
        setCurrentFolderId(folder.id);
        setBreadcrumbs([...breadcrumbs, { id: folder.id, name: folder.name }]);
    };

    const handleBreadcrumbClick = (index: number) => {
        const newBreadcrumbs = breadcrumbs.slice(0, index + 1);
        setBreadcrumbs(newBreadcrumbs);
        setCurrentFolderId(newBreadcrumbs[newBreadcrumbs.length - 1].id);
    };

    const handleEditFolder = (folder: DocumentItem) => {
        setSelectedFolder(folder);
        setShowFolderModal(true);
    };

    const formatFileSize = (bytes?: number) => {
        if (!bytes) return "-";
        const kb = bytes / 1024;
        if (kb < 1024) return `${kb.toFixed(2)} KB`;
        return `${(kb / 1024).toFixed(2)} MB`;
    };

    const SortIcon = ({ field }: { field: SortField }) => (
        <ArrowUpDown
            size={14}
            className="ms-1"
            style={{
                opacity: sortField === field ? 1 : 0.3,
                cursor: "pointer",
            }}
        />
    );

    return (
        <Container fluid className="p-6">
            <Breadcrumb>
                <Breadcrumb.Item
                    onClick={() => navigate("/clients")}
                    style={{ cursor: "pointer" }}
                >
                    Clients
                </Breadcrumb.Item>
                <Breadcrumb.Item active>{clientName} - Documents</Breadcrumb.Item>
            </Breadcrumb>

            <Breadcrumb className="mb-3">
                {breadcrumbs.map((crumb, index) => (
                    <Breadcrumb.Item
                        key={index}
                        active={index === breadcrumbs.length - 1}
                        onClick={() =>
                            index < breadcrumbs.length - 1 && handleBreadcrumbClick(index)
                        }
                        style={{
                            cursor:
                                index < breadcrumbs.length - 1 ? "pointer" : "default",
                        }}
                    >
                        <Folder size={14} className="me-1" />
                        {crumb.name}
                    </Breadcrumb.Item>
                ))}
            </Breadcrumb>

            <div className="d-flex justify-content-between mb-3">
                <Form.Control
                    placeholder="Search documents..."
                    style={{ width: 300 }}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <div>
                    <Button
                        variant="outline-primary"
                        className="me-2"
                        onClick={() => {
                            setSelectedFolder(null);
                            setShowFolderModal(true);
                        }}
                    >
                        <Folder size={16} className="me-1" />
                        New Folder
                    </Button>
                    <Button variant="primary" onClick={() => setShowDocumentModal(true)}>
                        <FileText size={16} className="me-1" />
                        Upload PDF
                    </Button>
                </div>
            </div>

            <Table bordered hover responsive className="text-nowrap">
                <thead>
                    <tr>
                        <th style={{ width: "50px" }}>Type</th>
                        <th style={{ cursor: "pointer" }} onClick={() => handleSort("name")}>
                            Name <SortIcon field="name" />
                        </th>
                        <th style={{ cursor: "pointer" }} onClick={() => handleSort("size")}>
                            Size <SortIcon field="size" />
                        </th>
                        <th style={{ cursor: "pointer" }} onClick={() => handleSort("date")}>
                            Created On <SortIcon field="date" />
                        </th>
                        <th style={{ width: "120px" }}>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {currentItems.length === 0 ? (
                        <tr>
                            <td colSpan={5} className="text-center text-muted py-4">
                                {search ? "No matching items found" : "No documents or folders found"}
                            </td>
                        </tr>
                    ) : (
                        currentItems.map((item) => (
                            <tr key={`${item.type}-${item.id}`}>
                                <td className="text-center">
                                    {item.type === "folder" ? (
                                        <Folder size={20} color="#ffc107" />
                                    ) : (
                                        <FileText size={20} color="#dc3545" />
                                    )}
                                </td>
                                <td>
                                    {item.type === "folder" ? (
                                        <span
                                            style={{
                                                cursor: "pointer",
                                                color: "#0d6efd",
                                                fontWeight: "bold",
                                            }}
                                            onClick={() => handleFolderClick(item)}
                                        >
                                            {item.name}
                                        </span>
                                    ) : (
                                        <span
                                            style={{ cursor: "pointer", color: "#0d6efd" }}
                                            onClick={() => handleDocumentClick(item)}
                                        >
                                            <strong>{item.name}</strong>
                                            <small className="text-muted ms-2">(PDF)</small>
                                        </span>
                                    )}
                                </td>
                                <td>{item.type === "folder" ? "-" : formatFileSize(item.fileSize)}</td>
                                <td>{item.createdOn?.substring(0, 10)}</td>
                                <td>
                                    {item.type === "file" && (
                                        <span
                                            title="Download"
                                            style={{ cursor: "pointer" }}
                                            className="me-2"
                                        >
                                            <FileText
                                                size={16}
                                                className="text-success"
                                                onClick={() => handleDownload(item)}
                                            />
                                        </span>
                                    )}
                                    {item.type === "folder" && (
                                        <span
                                            title="Edit"
                                            style={{ cursor: "pointer" }}
                                            className="me-2"
                                        >
                                            <Edit
                                                size={16}
                                                className="text-primary"
                                                onClick={() => handleEditFolder(item)}
                                            />
                                        </span>
                                    )}
                                    <span title="Delete" style={{ cursor: "pointer" }}>
                                        <Trash
                                            size={16}
                                            className="text-danger"
                                            onClick={() => handleDelete(item)}
                                        />
                                    </span>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </Table>

            <div className="d-flex justify-content-between align-items-center mt-3">
                <div className="text-muted">
                    Showing {indexOfFirstItem + 1} to{" "}
                    {Math.min(indexOfLastItem, sortedItems.length)} of {sortedItems.length}{" "}
                    items
                </div>

                {totalPages > 1 && (
                    <Pagination className="mb-0">
                        <Pagination.First
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(1)}
                        />
                        <Pagination.Prev
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(currentPage - 1)}
                        />

                        {[...Array(totalPages)].map((_, idx) => {
                            const pageNum = idx + 1;
                            if (
                                pageNum === 1 ||
                                pageNum === totalPages ||
                                (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                            ) {
                                return (
                                    <Pagination.Item
                                        key={pageNum}
                                        active={pageNum === currentPage}
                                        onClick={() => setCurrentPage(pageNum)}
                                    >
                                        {pageNum}
                                    </Pagination.Item>
                                );
                            } else if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                                return <Pagination.Ellipsis key={pageNum} disabled />;
                            }
                            return null;
                        })}

                        <Pagination.Next
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(currentPage + 1)}
                        />
                        <Pagination.Last
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(totalPages)}
                        />
                    </Pagination>
                )}
            </div>

            <DocumentModal
                show={showDocumentModal}
                onHide={() => setShowDocumentModal(false)}
                onSave={loadItems}
                clientId={parseInt(clientId!)}
                currentFolderId={currentFolderId}
            />

            <FolderModal
                show={showFolderModal}
                onHide={() => {
                    setShowFolderModal(false);
                    setSelectedFolder(null);
                }}
                onSave={loadItems}
                clientId={parseInt(clientId!)}
                currentFolderId={currentFolderId}
                selectedFolder={selectedFolder}
            />
        </Container>
    );
};

export default DocumentManagement;