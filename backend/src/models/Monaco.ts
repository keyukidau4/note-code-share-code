import {Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn} from "typeorm"

@Entity("monacos")
export class Monaco {
    @PrimaryGeneratedColumn()
    id!: number

    @Column({type: 'mediumtext'})
    code!: string

    @Column()
    theme!: string

    @Column()
    language!: string

    @Column()
    ip!: string

    @Column()
    userAgent!: string

    @Column()
    del_flg!: number

    @CreateDateColumn({name: "created_at"})
    createdAt!: Date

    @UpdateDateColumn({name: "updated_at"})
    updatedAt!: Date
}