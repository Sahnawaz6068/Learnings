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
const prisma_1 = require("../generated/prisma");
const express_1 = __importDefault(require("express"));
const clint = new prisma_1.PrismaClient();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.post("/signup", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield clint.user.create({
        data: {
            username: "sahnawaZeeshanD",
            email: "sahnawaZjlc@GMAILC.COM",
            password: "Sahnawa@1234",
            age: 21,
            city: "patna",
        }
    });
}));
app.post("/todo/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    console.log(id);
    try {
        const response = yield clint.todo.create({
            data: {
                title: "Plese bro Do DSA PLZ",
                description: "I will start DSA from JUNE",
                done: true,
                userId: 3
            }
        });
        res.status(200).json({
            response: response
        });
    }
    catch (err) {
        res.json({
            err: err
        });
    }
}));
app.listen(3000);
