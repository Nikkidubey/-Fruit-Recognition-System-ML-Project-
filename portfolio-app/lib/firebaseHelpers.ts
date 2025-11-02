import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "./firebase";
import { Project } from "./types";

const PROJECTS_COLLECTION = "projects";

// Get all projects from Firebase
export async function getProjects(): Promise<Project[]> {
  try {
    const querySnapshot = await getDocs(collection(db, PROJECTS_COLLECTION));
    const projects: Project[] = [];

    querySnapshot.forEach((doc) => {
      projects.push({ id: doc.id, ...doc.data() } as Project);
    });

    return projects;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

// Add a new project to Firebase
export async function addProject(project: Omit<Project, "id">): Promise<string | null> {
  try {
    const docRef = await addDoc(collection(db, PROJECTS_COLLECTION), project);
    return docRef.id;
  } catch (error) {
    console.error("Error adding project:", error);
    return null;
  }
}

// Update an existing project in Firebase
export async function updateProject(id: string, project: Partial<Project>): Promise<boolean> {
  try {
    const projectRef = doc(db, PROJECTS_COLLECTION, id);
    await updateDoc(projectRef, project);
    return true;
  } catch (error) {
    console.error("Error updating project:", error);
    return false;
  }
}

// Delete a project from Firebase
export async function deleteProject(id: string): Promise<boolean> {
  try {
    await deleteDoc(doc(db, PROJECTS_COLLECTION, id));
    return true;
  } catch (error) {
    console.error("Error deleting project:", error);
    return false;
  }
}
