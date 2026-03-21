import { Entity, PrimaryGeneratedColumn, Column, BeforeInsert, BeforeUpdate } from "typeorm";
import moment from "moment";

@Entity()
export class User{

    @PrimaryGeneratedColumn({name: 'id'})
    public id: number;

    @Column({name: 'first_name'})
    public firstName: string

    @Column({name: 'last_name'})
    public lastName: string

    @Column({name: 'age'})
    public age: number

    @Column({name: 'email'})
    public email: string;

    @Column({name: 'mobile_number'})
    public mobileNumber: string;

    @Column({name: 'address'})
    public address: string;

    @Column({name: 'is_delete'})
    public isDelete: number;

    @Column({name: 'is_active'})
    public isActive: number;

    @Column({name: 'created_date'})
    public createdDate: string;

    @Column({name: 'created_by'})
    public createdBy: number;

    @Column({name: 'modified_date'})
    public modifiedDate: string;

    @Column({name: 'modified_by'})
    public modifiedBy: number;

}
