export interface BaseMonaco {
    code: string,
    theme: string,
    language: string
}

export interface GetMonaco extends BaseMonaco {
    id: number
}