export type Patient = {
    id: number;
    nom: string;
    numero: number;
}

export type Agent = {
    id: number;
    nom: string;
    numero: number;
}
export type paiement = {
    id: number;
    montant: number;
    statut: "en_attente" | "valide"
}