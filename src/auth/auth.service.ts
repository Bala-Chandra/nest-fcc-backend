import { Injectable } from "@nestjs/common";

@Injectable({})
export class  AuthService{
login(){
    return { msg : 'I have sigmed up'};

}

signup(){
    return { msg: 'I have signed in'};
}

}