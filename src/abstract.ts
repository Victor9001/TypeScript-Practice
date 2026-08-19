 abstract class TakePhoto{
    constructor(
        public cameraMode: string,
        public filter: string
    ){}

    abstract getsepia(): void

}



class Instagram extends TakePhoto{
     constructor(
        public cameraMode: string,
        public filter: string,
        public burst: number

    ){
        super(cameraMode, filter)
    }
    getsepia(): void{
        console.log("vict")
    }
}

//const vic = new TakePhoto("test", "Test")