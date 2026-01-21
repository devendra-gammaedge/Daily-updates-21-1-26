import { Router } from "express";
import { user_login, user_register } from "../controllers/auth-controller.js";
const router = Router();
router.post('/login', user_login);
router.post('/register', user_register);
export default router;
//# sourceMappingURL=auth-route.js.map