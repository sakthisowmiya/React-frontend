/* eslint-disable @typescript-eslint/no-unused-vars */
import {
    Table,
    Button,
    Container,
    Breadcrumb,
    Form,
    Pagination,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    getAllClients,
    addOrUpdateClient,
    deleteClient,
} from "../../services/clientService";
import ClientModal from "./ClientModal";
import { Edit, Trash } from "lucide-react";
import { Client } from "./client.types";


const ClientTable = () => {
    const navigate = useNavigate();
    const [clients, setClients] = useState<Client[]>([]);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);

    useEffect(() => {
        loadClients();
    }, []);

    const loadClients = async () => {
        const data = await getAllClients();
        setClients(data);
    };

    const filteredClients = clients.filter((c) =>
        c.clientName.toLowerCase().includes(search.toLowerCase())
    );
    const handleSave = async (client: Client) => {
        const clientToSave = {
            ...client,
            id: client.id || 0  // This converts undefined to 0 for the backend
        };
        await addOrUpdateClient(clientToSave);
        setShowModal(false);
        setSelectedClient(null);
        loadClients();
    };

    const handleDelete = async (id?: number) => {
        if (!id) return;
        if (window.confirm("Delete this client?")) {
            await deleteClient(id);
            loadClients();
        }
    };

    return (
        <Container fluid className="p-6">
            <Breadcrumb>
                <Breadcrumb.Item>Home</Breadcrumb.Item>
                <Breadcrumb.Item active>Clients</Breadcrumb.Item>
            </Breadcrumb>

            <div className="d-flex justify-content-between mb-3">
                <Form.Control
                    placeholder="Search clients..."
                    style={{ width: 300 }}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <Button onClick={() => {
                    setSelectedClient(null); // Explicitly set to null first
                    setShowModal(true);
                }}>
                    Add Client
                </Button>

            </div>

            <Table bordered hover responsive className="text-nowrap">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Client Name</th>
                        <th>Description</th>
                        <th>Model</th>
                        <th>Workflow</th>
                        <th>Created On</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredClients.map((c) => (
                        <tr key={c.id}>
                            <td>{c.id}</td>
                            <td>
                                <span
                                    style={{
                                        color: '#0d6efd',
                                        cursor: 'pointer',
                                        textDecoration: 'underline'
                                    }}
                                    onClick={() => navigate(`/client/${c.id}/documents`, {
                                        state: { clientName: c.clientName }
                                    })}
                                >
                                    {c.clientName}
                                </span>
                            </td>
                            <td>{c.description}</td>
                            <td>{c.model}</td>
                            <td>{c.workflowType}</td>
                            <td>{c.createdOn?.substring(0, 10)}</td>
                            <td>
                                <Edit
                                    size={16}
                                    className="me-2 cursor-pointer"
                                    onClick={() => {
                                        setSelectedClient(c);
                                        setShowModal(true);
                                    }}
                                />
                                <Trash
                                    size={16}
                                    className="text-danger cursor-pointer"
                                    onClick={() => handleDelete(c.id)}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Pagination className="mt-3">
                <Pagination.Prev />
                <Pagination.Item active>1</Pagination.Item>
                <Pagination.Next />
            </Pagination>

            <ClientModal
                show={showModal}
                onHide={() => {
                    setShowModal(false);
                    setSelectedClient(null);
                }}
                onSave={handleSave}
                selectedClient={selectedClient}
            />

        </Container>
    );
};

export default ClientTable;
