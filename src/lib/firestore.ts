import { db } from "./firebase";
import { collection, getDocs, addDoc, doc, updateDoc, Timestamp, onSnapshot, Unsubscribe } from "firebase/firestore";
import type { Equipment, EquipmentDocument, StatusLog } from "./types";

const equipmentsCollection = collection(db, "equipments");

// Function to convert Firestore Timestamps to JS Date objects
const fromFirestore = (docData: any): Equipment => {
    const data = docData.data();
    return {
        ...data,
        id: docData.id,
        purchaseDate: (data.purchaseDate as Timestamp).toDate(),
        statusHistory: data.statusHistory.map((log: any) => ({
            ...log,
            date: (log.date as Timestamp).toDate(),
        })),
    } as Equipment;
}

// Function to listen for real-time updates on equipments
export const listenToEquipments = (callback: (equipments: Equipment[]) => void): Unsubscribe => {
    try {
        return onSnapshot(equipmentsCollection, (snapshot) => {
            const equipments = snapshot.docs.map(doc => fromFirestore({ id: doc.id, data: () => doc.data() }));
            callback(equipments);
        });
    } catch (error) {
        console.error("Error setting up listener: ", error);
        return () => {};
    }
};

// Function to get all equipments
export const getEquipments = async (): Promise<Equipment[]> => {
    try {
        const snapshot = await getDocs(equipmentsCollection);
        return snapshot.docs.map(doc => fromFirestore({ id: doc.id, data: () => doc.data() }));
    } catch (error) {
        console.error("Error getting documents: ", error);
        return [];
    }
}

// Function to add a new equipment
export const addEquipment = async (equipment: Omit<Equipment, "id">): Promise<string> => {
    try {
        const docData: EquipmentDocument = {
            ...equipment,
            purchaseDate: Timestamp.fromDate(equipment.purchaseDate as Date),
            statusHistory: equipment.statusHistory.map(log => ({
                ...log,
                date: Timestamp.fromDate(log.date as Date),
            }))
        };
        const docRef = await addDoc(equipmentsCollection, docData);
        return docRef.id;
    } catch (error) {
        console.error("Error adding document: ", error);
        throw error;
    }
};

// Function to update an existing equipment
export const updateEquipment = async (id: string, equipment: Partial<Equipment>) => {
    try {
        const equipmentRef = doc(db, "equipments", id);
        
        const updateData: Partial<EquipmentDocument> = { ...equipment };
        
        if (equipment.purchaseDate && equipment.purchaseDate instanceof Date) {
            updateData.purchaseDate = Timestamp.fromDate(equipment.purchaseDate);
        }

        if (equipment.statusHistory) {
            updateData.statusHistory = equipment.statusHistory.map(log => ({
                ...log,
                date: log.date instanceof Date ? Timestamp.fromDate(log.date) : log.date,
            }))
        }

        await updateDoc(equipmentRef, updateData);
    } catch (error) {
        console.error("Error updating document: ", error);
        throw error;
    }
};
