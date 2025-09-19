import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { Response } from "express";


@Catch()
export class AllExeptionFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp()
        const res = ctx.getResponse<Response>();
        console.log(exception);
        const status =
            exception instanceof HttpException
                ? exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR;
        let errormessage = "Internal server error";
        if (status === 500) {
            console.log(`Danng:${exception}`)
        }
        if(exception instanceof HttpException){
            const exeptionResponse:any=exception.getResponse()
            if(typeof exeptionResponse==='string'){
                errormessage=exeptionResponse;
            }else if(
                typeof exeptionResponse==="object"
                && exeptionResponse !== null
            ){
                const message=(exeptionResponse as any).message;
                if(Array.isArray(message)){
                    errormessage=message.join(', ')
                }else{
                    errormessage=message||errormessage;
                }
            }
        }
        const errorResponse={
            statusCode:status,
            error:{
                message:errormessage
            }
        }
        res.status(status).json(errorResponse);
    }
} 