import type { Request, Response, NextFunction } from 'express';


export function notFoundHandler(req: Request, res: Response): void {
    res.status(404).json({
        "success": false,
        "data": null,
        "error": { message: `Route ${req.method} ${req.path} not found` },
    });
}

export function errorHandler(
    err: Error, 
    req: Request, 
    res: Response, 
    _next: NextFunction,
): void {
    console.error(err);

    const statusCode = 500; 
    res.status(statusCode).json({
        "success": false,
        "data": null,
        "error": err.message,
    });

}







