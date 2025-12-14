export interface Document {
    id?: number;
    clientId: number;
    documentName: string;
    folderId?: number;
    fileContent?: string;
    fileSize?: number;
    contentType?: string;
    createdOn?: string;
    createdBy?: string;
    modifiedOn?: string;
    modifiedBy?: string;
}

export interface DocumentFolder {
    id?: number;
    clientId: number;
    folderName: string;
    parentFolderId?: number;
    createdOn?: string;
    createdBy?: string;
    modifiedOn?: string;
    modifiedBy?: string;
}

export interface DocumentItem {
    id: number;
    name: string;
    type: 'folder' | 'file';
    folderId?: number;
    parentFolderId?: number;
    fileSize?: number;
    contentType?: string;
    createdOn?: string;
}

export interface BreadcrumbItem {
    id: number | null;
    name: string;
}