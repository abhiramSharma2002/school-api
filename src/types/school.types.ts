export interface School{
    id:number;
    name:string;
    address:string;
    latitude:number;
    longitude:number;
    created_at:Date;
}

export interface SchoolWithDistance extends School{
    distance:number;
}

