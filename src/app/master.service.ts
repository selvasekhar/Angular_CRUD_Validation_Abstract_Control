import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "./environment.development";

@Injectable({
    providedIn:'root'
})

export class masterService{
    private readonly url = environment.apiUrl

    // url = "http://localhost:3000/posts/"
    constructor(private http:HttpClient){        
    }

    getalldatas(){
        return this.http.get(this.url)
    }

    adddata(data:any):Observable<any>{
        return this.http.post(this.url, data)
    }

    onEdit(id:number){
        return this.http.get(this.url + id)
    }
    onDelete(id:number){
        return this.http.delete(this.url + id)
    }

}