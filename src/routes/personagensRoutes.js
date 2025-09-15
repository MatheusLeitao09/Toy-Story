import express from "express";
import { getAllPersonagens, getPersonagemById, createPersonagem, deletePersonagem, updatePersonagem, getPersonagemComMaisEstoque
    
} from "../controllers/personagensController.js";

const router = express.Router();

// Rotas para barbies - todas usando ID quando necessário
router.get("/:id", getPersonagemById ); 
router.get("/", getAllPersonagens );              
router.post("/", createPersonagem, );            
router.delete("/:id",  deletePersonagem);      
router.put("/:id", updatePersonagem);         
router.get("//maisEstoque", getPersonagemComMaisEstoque)
export default router;