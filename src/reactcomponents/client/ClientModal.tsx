import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { useEffect, useState } from "react";

interface Client {
    id?: number;
    clientName: string;
    description: string;
    model: string;
    filePath: string;
    workflowType: "Taxonomy" | "Configurable";
    retentionPeriod?: number;
}

interface Props {
    show: boolean;
    onHide: () => void;
    onSave: (client: Client) => Promise<void>;

    selectedClient?: Client | null;
}

const ClientModal = ({ show, onHide, onSave, selectedClient }: Props) => {
    const [client, setClient] = useState<Client>({
        clientName: "",
        description: "",
        model: "",
        filePath: "",
        workflowType: "Taxonomy",
        retentionPeriod: undefined,
    });

    useEffect(() => {
        if (show) {
            if (selectedClient) {
                setClient(selectedClient);
            } else {
                setClient({
                    // Remove id: 0 from here - let it be undefined for new clients
                    clientName: "",
                    description: "",
                    model: "",
                    filePath: "",
                    workflowType: "Taxonomy",
                    retentionPeriod: undefined,
                });
            }
        }
    }, [show, selectedClient]);

    const isValid = () => {
        return client.clientName.trim() !== "" &&
            client.description.trim() !== "" &&
            client.model.trim() !== "" &&
            client.filePath.trim() !== "";
    };

    const handleSave = () => {
        if (isValid()) {
            onSave(client);
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>
                    {selectedClient ? "Edit Client" : "Add Client"}
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>
                    <Row>
                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>Client Name *</Form.Label>
                                <Form.Control
                                    value={client.clientName}
                                    onChange={(e) =>
                                        setClient({ ...client, clientName: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>Model *</Form.Label>
                                <Form.Control
                                    value={client.model}
                                    onChange={(e) =>
                                        setClient({ ...client, model: e.target.value })
                                    }
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="mt-3">
                        <Form.Label>Description *</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={2}
                            value={client.description}
                            onChange={(e) =>
                                setClient({ ...client, description: e.target.value })
                            }
                        />
                    </Form.Group>

                    <Form.Group className="mt-3">
                        <Form.Label>File Path *</Form.Label>
                        <Form.Control
                            value={client.filePath}
                            onChange={(e) =>
                                setClient({ ...client, filePath: e.target.value })
                            }
                        />
                    </Form.Group>

                    <Form.Group className="mt-3">
                        <Form.Label>Retention Period</Form.Label>
                        <Form.Control
                            type="number"
                            value={client.retentionPeriod ?? ""}
                            onChange={(e) =>
                                setClient({
                                    ...client,
                                    retentionPeriod: e.target.value ? Number(e.target.value) : undefined,
                                })
                            }
                        />
                    </Form.Group>

                    <Form.Group className="mt-3">
                        <Form.Label>Workflow Type *</Form.Label>
                        <div>
                            <Form.Check
                                inline
                                label="Taxonomy"
                                type="radio"
                                checked={client.workflowType === "Taxonomy"}
                                onChange={() =>
                                    setClient({ ...client, workflowType: "Taxonomy" })
                                }
                            />
                            <Form.Check
                                inline
                                label="Configurable"
                                type="radio"
                                checked={client.workflowType === "Configurable"}
                                onChange={() =>
                                    setClient({ ...client, workflowType: "Configurable" })
                                }
                            />
                        </div>
                    </Form.Group>
                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Cancel
                </Button>
                <Button
                    variant="primary"
                    disabled={!isValid()}
                    onClick={handleSave}
                >
                    Save
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ClientModal;