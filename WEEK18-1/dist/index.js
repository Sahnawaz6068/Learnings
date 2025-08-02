"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const prisma_1 = require("../generated/prisma");
require("dotenv/config");
const PORT = process.env.PORT || 4000;
const app = (0, express_1.default)();
const client = new prisma_1.PrismaClient();
app.get("/", (req, res) => {
    res.json({
        msg: "everything is just okey"
    });
});
app.get('/todo/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const user = yield client.user.findFirst({
        where: {
            id: parseInt(id)
        },
        include: {
            todos: true
        }
    });
    console.log({ user });
    console.log(user === null || user === void 0 ? void 0 : user.todos);
    res.json({
        msg: { user }
    });
}));
/*
await client.user.create({
    data:{
        userName:"AjadKhan2",
        password:"Sahnawaz@123",
        city:"Patna",
        age:21
    }
})
*/
app.listen(PORT, () => {
    console.log("App is runningon port" + PORT);
});
