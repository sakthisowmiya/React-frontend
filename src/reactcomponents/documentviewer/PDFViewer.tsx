/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react";
import { Button, Spinner, Breadcrumb, Container } from "react-bootstrap";
import {
    ZoomIn,
    ZoomOut,
    Download,
    ChevronLeft,
    ChevronRight,
    Folder,
} from "lucide-react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getDocumentContent, downloadDocument } from "../../services/documentService";

const PDFViewer = () => {
    const { clientId, documentId } = useParams<{ clientId: string; documentId: string }>();
    const navigate = useNavigate();
    const location = useLocation();

    const documentName = location.state?.documentName || "Document";
    const clientName = location.state?.clientName || "Client";
    const breadcrumbs = location.state?.breadcrumbs || [{ id: null, name: "Root" }];

    const [numPages, setNumPages] = useState<number>(0);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [scale, setScale] = useState<number>(1.2);
    const [pdfUrl, setPdfUrl] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (documentId) {
            loadPDF();
        }
        return () => {
            if (pdfUrl) {
                URL.revokeObjectURL(pdfUrl);
            }
        };
    }, [documentId]);

    const loadPDF = async () => {
        try {
            setLoading(true);
            setError(null);

            console.log("Loading PDF for document ID:", documentId);

            const response = await getDocumentContent(parseInt(documentId!));

            console.log("Response received:", response);

            if (!response.content) {
                throw new Error("No content received from server");
            }

            // Convert base64 to blob and create URL
            const binaryString = atob(response.content);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }

            console.log("PDF bytes created, length:", bytes.length);

            const blob = new Blob([bytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);

            console.log("PDF URL created:", url);

            setPdfUrl(url);
            setLoading(false);
        } catch (err) {
            console.error("Error loading PDF:", err);
            setError("Failed to load PDF. Please try again.");
            setLoading(false);
        }
    };

    const handleZoomIn = () => {
        setScale((prevScale) => Math.min(prevScale + 0.2, 3.0));
    };

    const handleZoomOut = () => {
        setScale((prevScale) => Math.max(prevScale - 0.2, 0.5));
    };

    const handlePreviousPage = () => {
        const iframe = document.getElementById('pdf-iframe') as HTMLIFrameElement;
        if (iframe && iframe.contentWindow) {
            // Navigate in iframe if possible
            setPageNumber((prev) => Math.max(prev - 1, 1));
        }
    };

    const handleNextPage = () => {
        const iframe = document.getElementById('pdf-iframe') as HTMLIFrameElement;
        if (iframe && iframe.contentWindow) {
            setPageNumber((prev) => Math.min(prev + 1, numPages));
        }
    };

    const handleDownload = async () => {
        try {
            const response = await downloadDocument(parseInt(documentId!));
            const blob = new Blob([response.data], { type: "application/pdf" });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", documentName);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Download failed:", error);
            alert("Failed to download PDF");
        }
    };

    const handleBackToDocuments = () => {
        navigate(`/clients/${clientId}/documents`, {
            state: { clientName, breadcrumbs }
        });
    };

    return (
        <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
            {/* Header Section */}
            <div style={{ backgroundColor: "#f8f9fa", borderBottom: "1px solid #dee2e6" }}>
                <Container fluid className="py-3">
                    {/* Breadcrumb Navigation */}
                    <Breadcrumb className="mb-2">
                        <Breadcrumb.Item
                            onClick={() => navigate('/clients')}
                            style={{ cursor: 'pointer' }}
                        >
                            Clients
                        </Breadcrumb.Item>
                        <Breadcrumb.Item
                            onClick={handleBackToDocuments}
                            style={{ cursor: 'pointer' }}
                        >
                            {clientName} - Documents
                        </Breadcrumb.Item>
                        {breadcrumbs.map((crumb: any, index: number) => (
                            <Breadcrumb.Item
                                key={index}
                                active={index === breadcrumbs.length - 1}
                            >
                                <Folder size={14} className="me-1" />
                                {crumb.name}
                            </Breadcrumb.Item>
                        ))}
                        <Breadcrumb.Item active>{documentName}</Breadcrumb.Item>
                    </Breadcrumb>

                    {/* Document Name */}
                    <h5 className="mb-0">{documentName}</h5>
                </Container>
            </div>

            {/* Toolbar */}
            <div
                className="d-flex justify-content-between align-items-center px-4 py-2"
                style={{ backgroundColor: "#4a6fa5", color: "white" }}
            >
                <div className="d-flex align-items-center gap-2">
                    <Button
                        variant="light"
                        size="sm"
                        onClick={handlePreviousPage}
                        disabled={loading}
                    >
                        <ChevronLeft size={16} />
                    </Button>
                    <span className="mx-2">
                        Page Navigation
                    </span>
                    <Button
                        variant="light"
                        size="sm"
                        onClick={handleNextPage}
                        disabled={loading}
                    >
                        <ChevronRight size={16} />
                    </Button>
                </div>

                <div className="d-flex align-items-center gap-2">
                    <span>Zoom in</span>
                    <Button
                        variant="light"
                        size="sm"
                        onClick={handleZoomOut}
                        disabled={loading}
                        title="Zoom Out"
                    >
                        <ZoomOut size={16} />
                    </Button>
                    <span className="mx-2">{Math.round(scale * 100)}%</span>
                    <Button
                        variant="light"
                        size="sm"
                        onClick={handleZoomIn}
                        disabled={loading}
                        title="Zoom In"
                    >
                        <ZoomIn size={16} />
                    </Button>
                    <div className="vr mx-2" style={{ height: "24px" }}></div>
                    <Button
                        variant="light"
                        size="sm"
                        onClick={handleDownload}
                        disabled={loading}
                        title="Download PDF"
                    >
                        <Download size={16} />
                    </Button>
                    <span className="ms-2">download</span>
                </div>
            </div>

            {/* PDF Viewer Area */}
            <div
                style={{
                    flex: 1,
                    backgroundColor: "#525659",
                    overflow: "hidden",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                {loading && (
                    <div className="text-center text-white">
                        <Spinner animation="border" />
                        <p className="mt-2">Loading PDF...</p>
                    </div>
                )}

                {error && (
                    <div className="text-center text-white">
                        <div className="bg-white p-4 rounded" style={{ maxWidth: "500px" }}>
                            <p className="text-danger mb-3">{error}</p>
                            <Button variant="primary" onClick={loadPDF} className="me-2">
                                Retry
                            </Button>
                            <Button variant="success" onClick={handleDownload}>
                                Download Instead
                            </Button>
                        </div>
                    </div>
                )}

                {!loading && !error && pdfUrl && (
                    <iframe
                        id="pdf-iframe"
                        src={`${pdfUrl}#zoom=${scale * 100}`}
                        style={{
                            width: "100%",
                            height: "100%",
                            border: "none",
                        }}
                        title={documentName}
                    />
                )}
            </div>

            {/* Pagination footer */}
            <div
                className="text-center py-2"
                style={{
                    backgroundColor: "#4a6fa5",
                    color: "white",
                    fontSize: "0.9rem",
                    borderTop: "1px solid rgba(255,255,255,0.1)"
                }}
            >
                Pagination
            </div>
        </div>
    );
};

export default PDFViewer;