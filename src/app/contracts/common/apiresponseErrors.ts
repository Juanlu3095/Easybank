export interface ApiresponseErrors<T>{
    detail: string,
    instance: string,
    status: number,
    title: string,
    type: string,
    timestamp?: Date,
    errors?: T
}