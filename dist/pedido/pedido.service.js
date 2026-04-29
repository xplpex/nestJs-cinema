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
exports.PedidoService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PedidoService = class PedidoService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createPedidoDto) {
        const ingressosIds = createPedidoDto.ingressosIds || [];
        const combosIds = createPedidoDto.combosIds || [];
        const ingressos = await this.prisma.ingresso.findMany({
            where: { id: { in: ingressosIds } },
        });
        const combosIdsUnicos = [...new Set(combosIds)];
        const combos = await this.prisma.combo.findMany({
            where: { id: { in: combosIdsUnicos } },
        });
        if (ingressosIds.length > 0 && ingressos.length !== ingressosIds.length) {
            throw new common_1.NotFoundException('Algum Ingresso listado não foi encontrado no banco.');
        }
        if (combosIds.length > 0 && combos.length !== combosIdsUnicos.length) {
            throw new common_1.NotFoundException('Algum Combo listado não foi encontrado no banco.');
        }
        let valorCalculado = 0;
        for (const ingresso of ingressos) {
            valorCalculado += ingresso.valorPago;
        }
        const comboMap = new Map(combos.map((c) => [c.id, c]));
        for (const comboId of combosIds) {
            const combo = comboMap.get(comboId);
            if (combo)
                valorCalculado += combo.preco;
        }
        return this.prisma.pedido.create({
            data: {
                valorTotal: valorCalculado,
                ingressos: {
                    connect: ingressosIds.map((id) => ({ id })),
                },
                itensCombo: {
                    create: combosIds.map((id) => ({ comboId: id })),
                },
            },
            include: {
                ingressos: true,
                itensCombo: { include: { combo: true } },
            },
        });
    }
    async findAll() {
        return this.prisma.pedido.findMany({
            include: { ingressos: true, itensCombo: { include: { combo: true } } },
        });
    }
    async findOne(id) {
        const pedido = await this.prisma.pedido.findUnique({
            where: { id },
            include: { ingressos: true, itensCombo: { include: { combo: true } } },
        });
        if (!pedido)
            throw new common_1.NotFoundException('Pedido não processado/encontrado');
        return pedido;
    }
};
exports.PedidoService = PedidoService;
exports.PedidoService = PedidoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PedidoService);
//# sourceMappingURL=pedido.service.js.map