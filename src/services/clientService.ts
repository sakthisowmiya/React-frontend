/* eslint-disable @typescript-eslint/no-explicit-any */

import axios from "axios";
import { Client } from "../reactcomponents/client/client.types";

const API_URL = "https://localhost:44381/api/Client";

export const getAllClients = async (): Promise<Client[]> => {
    const res = await axios.post(`${API_URL}/GetAll`);

    // ?? Normalize backend data
    return res.data.map((c: any) => ({
        ...c,
        workflowType:
            c.workflowType === "Configurable" ? "Configurable" : "Taxonomy",
    }));
};

export const addOrUpdateClient = async (client: Client) => {
    const payload = {
        id: client.id || 0,
        clientName: client.clientName,
        description: client.description,
        model: client.model,
        filePath: client.filePath,
        workflowType: client.workflowType,
        retentionPeriod: client.retentionPeriod || null,
        createdBy: "CurrentUser", // Replace with actual user
        modifiedBy: "CurrentUser" // Replace with actual user
    };

    try {
        return await axios.post(`${API_URL}/AddOrEdit`, payload, {
            headers: {
                "Content-Type": "application/json"
            }
        });
    } catch (error: any) {
        console.error("Full error response:", error.response?.data);
        console.error("Status:", error.response?.status);
        throw error;
    }
};
export const deleteClient = async (id: number) => {
    return axios.post(`${API_URL}/Delete`, id, {
        headers: { "Content-Type": "application/json" },
    });
};

export const getClientById = async (id: number) => {
    return axios.post(`${API_URL}/GetById`, id, {
        headers: { "Content-Type": "application/json" },
    });
};
