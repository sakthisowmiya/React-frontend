//import axios from "axios";
//import { Document, DocumentFolder, DocumentItem } from "../reactcomponents/document/document.types";

//const API_URL = "https://localhost:44381/api";

//export const getAllDocumentsByClientId = async (clientId: number): Promise<Document[]> => {
//    try {
//        const res = await axios.post(`${API_URL}/Document/GetAllByClientId`, clientId, {
//            headers: { "Content-Type": "application/json" }
//        });
//        return res.data;
//    } catch (error) {
//        console.error("Error fetching documents:", error);
//        return [];
//    }
//};

//export const getAllFoldersByClientId = async (clientId: number): Promise<DocumentFolder[]> => {
//    try {
//        const res = await axios.post(`${API_URL}/DocumentFolder/GetAllByClientId`, clientId, {
//            headers: { "Content-Type": "application/json" }
//        });
//        return res.data;
//    } catch (error) {
//        console.error("Error fetching folders:", error);
//        return [];
//    }
//};

//export const getFoldersByParentId = async (clientId: number, parentFolderId: number | null): Promise<DocumentFolder[]> => {
//    try {
//        const res = await axios.post(`${API_URL}/DocumentFolder/GetByParentFolderId`, {
//            clientId,
//            parentFolderId
//        }, {
//            headers: { "Content-Type": "application/json" }
//        });
//        return res.data;
//    } catch (error) {
//        console.error("Error fetching folders by parent:", error);
//        return [];
//    }
//};

//export const getDocumentsByFolderId = async (clientId: number, folderId: number | null): Promise<Document[]> => {
//    try {
//        const allDocs = await getAllDocumentsByClientId(clientId);
//        return allDocs.filter(d => d.folderId === folderId);
//    } catch (error) {
//        console.error("Error fetching documents by folder:", error);
//        return [];
//    }
//};

//export const addDocument = async (document: {
//    clientId: number;
//    documentName: string;
//    folderId?: number;
//    fileBase64: string;
//    contentType: string;
//}) => {
//    return axios.post(`${API_URL}/Document/Add`, document, {
//        headers: { "Content-Type": "application/json" }
//    });
//};

//export const addFolder = async (folder: DocumentFolder) => {
//    return axios.post(`${API_URL}/DocumentFolder/Add`, folder, {
//        headers: { "Content-Type": "application/json" }
//    });
//};

//export const updateFolder = async (folder: DocumentFolder) => {
//    return axios.post(`${API_URL}/DocumentFolder/Update`, folder, {
//        headers: { "Content-Type": "application/json" }
//    });
//};

//export const deleteDocument = async (id: number) => {
//    return axios.post(`${API_URL}/Document/Delete`, id, {
//        headers: { "Content-Type": "application/json" }
//    });
//};

//export const deleteFolder = async (id: number) => {
//    return axios.post(`${API_URL}/DocumentFolder/Delete`, id, {
//        headers: { "Content-Type": "application/json" }
//    });
//};

//export const downloadDocument = async (id: number) => {
//    const res = await axios.post(`${API_URL}/Document/Download`, id, {
//        headers: { "Content-Type": "application/json" },
//        responseType: 'blob'
//    });
//    return res;
//};

//export const getFolderById = async (id: number): Promise<DocumentFolder | null> => {
//    try {
//        const res = await axios.post(`${API_URL}/DocumentFolder/GetById`, id, {
//            headers: { "Content-Type": "application/json" }
//        });
//        return res.data;
//    } catch (error) {
//        console.error("Error fetching folder by id:", error);
//        return null;
//    }
//};
//export const getDocumentContent = async (id: number) => {
//    const response = await axios.get(`${API_BASE_URL}/View/${id}`, {
//        responseType: 'arraybuffer'
//    });
//    return {
//        content: btoa(
//            new Uint8Array(response.data)
//                .reduce((data, byte) => data + String.fromCharCode(byte), '')
//        )
//    };
//};

//// Alternative: If you prefer POST, wrap the ID in an object
//export const getDocumentContentPost = async (id: number) => {
//    const response = await axios.post(`${API_URL}/Document/GetContent`, JSON.stringify(id), {
//        headers: {
//            'Content-Type': 'application/json'
//        }
//    });
//    return response.data;
//};

//// NEW: View document (alternative using GET endpoint)
//export const viewDocument = async (id: number) => {
//    const response = await axios.get(`${API_URL}/Document/View/${id}`, {
//        responseType: 'arraybuffer'
//    });
//    return response;
//};
//export const getCurrentFolderItems = async (
//    clientId: number,
//    currentFolderId: number | null
//): Promise<DocumentItem[]> => {
//    const [documents, folders] = await Promise.all([
//        getDocumentsByFolderId(clientId, currentFolderId),
//        getFoldersByParentId(clientId, currentFolderId)
//    ]);

//    const folderItems: DocumentItem[] = folders.map(f => ({
//        id: f.id!,
//        name: f.folderName,
//        type: 'folder' as const,
//        parentFolderId: f.parentFolderId,
//        createdOn: f.createdOn
//    }));

//    const documentItems: DocumentItem[] = documents.map(d => ({
//        id: d.id!,
//        name: d.documentName,
//        type: 'file' as const,
//        folderId: d.folderId,
//        fileSize: d.fileSize,
//        contentType: d.contentType,
//        createdOn: d.createdOn
//    }));

//    return [...folderItems, ...documentItems];
//};
import axios from "axios";
import { Document, DocumentFolder, DocumentItem } from "../reactcomponents/document/document.types";

const API_URL = "https://localhost:44381/api";

export const getAllDocumentsByClientId = async (clientId: number): Promise<Document[]> => {
    try {
        const res = await axios.post(`${API_URL}/Document/GetAllByClientId`, clientId, {
            headers: { "Content-Type": "application/json" }
        });
        return res.data;
    } catch (error) {
        console.error("Error fetching documents:", error);
        return [];
    }
};

export const getAllFoldersByClientId = async (clientId: number): Promise<DocumentFolder[]> => {
    try {
        const res = await axios.post(`${API_URL}/DocumentFolder/GetAllByClientId`, clientId, {
            headers: { "Content-Type": "application/json" }
        });
        return res.data;
    } catch (error) {
        console.error("Error fetching folders:", error);
        return [];
    }
};

export const getFoldersByParentId = async (clientId: number, parentFolderId: number | null): Promise<DocumentFolder[]> => {
    try {
        const res = await axios.post(`${API_URL}/DocumentFolder/GetByParentFolderId`, {
            clientId,
            parentFolderId
        }, {
            headers: { "Content-Type": "application/json" }
        });
        return res.data;
    } catch (error) {
        console.error("Error fetching folders by parent:", error);
        return [];
    }
};

export const getDocumentsByFolderId = async (clientId: number, folderId: number | null): Promise<Document[]> => {
    try {
        const allDocs = await getAllDocumentsByClientId(clientId);
        return allDocs.filter(d => d.folderId === folderId);
    } catch (error) {
        console.error("Error fetching documents by folder:", error);
        return [];
    }
};

export const addDocument = async (document: {
    clientId: number;
    documentName: string;
    folderId?: number;
    fileBase64: string;
    contentType: string;
}) => {
    return axios.post(`${API_URL}/Document/Add`, document, {
        headers: { "Content-Type": "application/json" }
    });
};

export const addFolder = async (folder: DocumentFolder) => {
    return axios.post(`${API_URL}/DocumentFolder/Add`, folder, {
        headers: { "Content-Type": "application/json" }
    });
};

export const updateFolder = async (folder: DocumentFolder) => {
    return axios.post(`${API_URL}/DocumentFolder/Update`, folder, {
        headers: { "Content-Type": "application/json" }
    });
};

export const deleteDocument = async (id: number) => {
    return axios.post(`${API_URL}/Document/Delete`, id, {
        headers: { "Content-Type": "application/json" }
    });
};

export const deleteFolder = async (id: number) => {
    return axios.post(`${API_URL}/DocumentFolder/Delete`, id, {
        headers: { "Content-Type": "application/json" }
    });
};

export const downloadDocument = async (id: number) => {
    const res = await axios.post(`${API_URL}/Document/Download`, id, {
        headers: { "Content-Type": "application/json" },
        responseType: 'blob'
    });
    return res;
};

export const getFolderById = async (id: number): Promise<DocumentFolder | null> => {
    try {
        const res = await axios.post(`${API_URL}/DocumentFolder/GetById`, id, {
            headers: { "Content-Type": "application/json" }
        });
        return res.data;
    } catch (error) {
        console.error("Error fetching folder by id:", error);
        return null;
    }
};

// NEW: Get document content for viewing PDF
export const getDocumentContent = async (id: number) => {
    try {
        const response = await axios.get(`${API_URL}/Document/View/${id}`, {
            responseType: 'arraybuffer'
        });

        // Convert arraybuffer to base64
        const base64 = btoa(
            new Uint8Array(response.data)
                .reduce((data, byte) => data + String.fromCharCode(byte), '')
        );

        return {
            content: base64,
            contentType: 'application/pdf'
        };
    } catch (error) {
        console.error("Error fetching document content:", error);
        throw error;
    }
};

export const getCurrentFolderItems = async (
    clientId: number,
    currentFolderId: number | null
): Promise<DocumentItem[]> => {
    const [documents, folders] = await Promise.all([
        getDocumentsByFolderId(clientId, currentFolderId),
        getFoldersByParentId(clientId, currentFolderId)
    ]);

    const folderItems: DocumentItem[] = folders.map(f => ({
        id: f.id!,
        name: f.folderName,
        type: 'folder' as const,
        parentFolderId: f.parentFolderId,
        createdOn: f.createdOn
    }));

    const documentItems: DocumentItem[] = documents.map(d => ({
        id: d.id!,
        name: d.documentName,
        type: 'file' as const,
        folderId: d.folderId,
        fileSize: d.fileSize,
        contentType: d.contentType,
        createdOn: d.createdOn
    }));

    return [...folderItems, ...documentItems];
};