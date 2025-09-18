import { createParamDecorator, ExecutionContext, InternalServerErrorException, UnauthorizedException } from "@nestjs/common";


export const CookieGetter=createParamDecorator(
    (data:string,context:ExecutionContext):Promise<string>=>{
        try {
            
            const request=context.switchToHttp().getRequest();
            const refresh=request.cookies[data];
            if(!refresh){
                throw new UnauthorizedException("Refresh token not found")
            }
           
            return refresh
        } catch (error) {
            throw new InternalServerErrorException(`error on reading cookie ${error}`)
        }
    }
)