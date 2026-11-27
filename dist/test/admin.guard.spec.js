"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const jwt = __importStar(require("jsonwebtoken"));
const admin_guard_1 = require("../src/auth/admin.guard");
function contextWithAuth(header) {
    return {
        switchToHttp: () => ({
            getRequest: () => ({ headers: header ? { authorization: header } : {} }),
        }),
    };
}
describe('AdminGuard', () => {
    const guard = new admin_guard_1.AdminGuard();
    it('rejects unauthenticated access', () => {
        expect(() => guard.canActivate(contextWithAuth())).toThrow(common_1.UnauthorizedException);
    });
    it('rejects a valid customer token', () => {
        process.env.JWT_SECRET = 'test-secret';
        const token = jwt.sign({ sub: 1, role: 'customer' }, 'test-secret');
        expect(() => guard.canActivate(contextWithAuth(`Bearer ${token}`))).toThrow(common_1.ForbiddenException);
    });
    it('allows a signed administrator token', () => {
        process.env.JWT_SECRET = 'test-secret';
        const token = jwt.sign({ sub: 1, role: 'admin' }, 'test-secret');
        expect(guard.canActivate(contextWithAuth(`Bearer ${token}`))).toBe(true);
    });
});
//# sourceMappingURL=admin.guard.spec.js.map