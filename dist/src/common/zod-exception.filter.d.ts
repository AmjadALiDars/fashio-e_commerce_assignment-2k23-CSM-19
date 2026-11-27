import { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { ZodError } from 'zod';
export declare class ZodExceptionFilter implements ExceptionFilter {
    catch(exception: ZodError, host: ArgumentsHost): void;
}
