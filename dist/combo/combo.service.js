"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComboService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ComboService = class ComboService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createComboDto) {
        return this.prisma.combo.create({
            data: createComboDto,
        });
    }
    async findAll() {
        return this.prisma.combo.findMany();
    }
    async findOne(id) {
        const combo = await this.prisma.combo.findUnique({ where: { id } });
        if (!combo)
            throw new common_1.NotFoundException('Combo não encontrado no sistema.');
        return combo;
    }
};
exports.ComboService = ComboService;
exports.ComboService = ComboService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ComboService);
//# sourceMappingURL=combo.service.js.map