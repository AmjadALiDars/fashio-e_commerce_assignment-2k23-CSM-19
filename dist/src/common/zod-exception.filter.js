"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZodExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const zod_1 = require("zod");
let ZodExceptionFilter = class ZodExceptionFilter {
    catch(exception, host) {
        const response = host.switchToHttp().getResponse();
        response.status(common_1.HttpStatus.UNPROCESSABLE_ENTITY).json({
            success: false,
            message: 'Validation failed',
            errors: exception.issues.map((issue) => ({
                field: issue.path.join('.'),
                message: issue.message,
            })),
        });
    }
};
exports.ZodExceptionFilter = ZodExceptionFilter;
exports.ZodExceptionFilter = ZodExceptionFilter = __decorate([
    (0, common_1.Catch)(zod_1.ZodError)
], ZodExceptionFilter);
//# sourceMappingURL=zod-exception.filter.js.map