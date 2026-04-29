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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessaoController = void 0;
const common_1 = require("@nestjs/common");
const sessao_service_1 = require("./sessao.service");
const create_sessao_dto_1 = require("./dto/create-sessao.dto");
const swagger_1 = require("@nestjs/swagger");
let SessaoController = class SessaoController {
    sessaoService;
    constructor(sessaoService) {
        this.sessaoService = sessaoService;
    }
    create(createSessaoDto) {
        return this.sessaoService.create(createSessaoDto);
    }
    findAll() {
        return this.sessaoService.findAll();
    }
    findOne(id) {
        return this.sessaoService.findOne(id);
    }
};
exports.SessaoController = SessaoController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Abre uma nova sessão para exibição' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_sessao_dto_1.CreateSessaoDto]),
    __metadata("design:returntype", void 0)
], SessaoController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Lista todas as sessões agendadas' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SessaoController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Dados únicos de uma sessão com IDs atrelados relatados',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SessaoController.prototype, "findOne", null);
exports.SessaoController = SessaoController = __decorate([
    (0, swagger_1.ApiTags)('Sessões'),
    (0, common_1.Controller)('sessao'),
    __metadata("design:paramtypes", [sessao_service_1.SessaoService])
], SessaoController);
//# sourceMappingURL=sessao.controller.js.map