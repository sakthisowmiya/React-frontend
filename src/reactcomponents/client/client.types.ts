export interface Client {
    id?: number;  // Make id optional with ?
    clientName: string;
    description: string;
    model: string;
    filePath: string;
    workflowType: "Taxonomy" | "Configurable";
    retentionPeriod?: number;
    createdOn?: string;
}