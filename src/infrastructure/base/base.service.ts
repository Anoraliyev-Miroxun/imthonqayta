import { Repository } from "typeorm";
import { IFindOptions, ISuccess } from "../response/interface-success";
import { HttpException } from "@nestjs/common";
import { getSuccess } from "../response/get-success-res";





export class BaseService<CreateDto, UpdateDto, Entity> {
    constructor(
        private readonly repo: Repository<any>
    ) { }
    get getRepo() {
        return this.repo
    }


    async create(dto: CreateDto): Promise<ISuccess> {
        let data = this.repo.create({ ...dto })
        data = (await this.repo.save(data)) as any as Entity
        return getSuccess(data, 201)
    }

    async findAll(options?:IFindOptions<Entity>):Promise<ISuccess> {
        
        const data=(await this.repo.find({...options}))as Entity[]
        return getSuccess(data)
    }

    async byIdGet(id:number,options?:IFindOptions<Entity>):Promise<ISuccess> {
        const data=(await this.repo.findOne({
            select:options?.select || {},
            relations:options?.relations || [],
            where:{id,...options?.where}
        }))as unknown as Entity;
        if(!data){
            throw new HttpException("not found",404)
        }
        return getSuccess(data)

    }

    async update(id:number,updateDto:UpdateDto):Promise<ISuccess> {
        await this.byIdGet(id)
        await this.repo.update(id,updateDto as any)
        const data=await this.repo.findOne({where:{id}})
        return getSuccess(data)
    }

    async delete(id:number) {
        const data=await this.repo.findOne({where:{id}})
        if(!data){
            throw new HttpException("not found",404)
        }

        (await this.repo.delete(id))as unknown as Entity
        return getSuccess({})
    }
}
