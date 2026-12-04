class Maca extends ObjetoJogo {
   constructor(){
        super(30);
   }
   desenhar(){
        canvasCtx.fillStyle = 'orange';
        canvasCtx.beginPath();
        canvasCtx.arc(
            this.x + this.tamanho / 2,
            this.y + this.tamanho / 2,
            this.tamanho / 2,
            0,
            Math.PI * 2
        );
        canvasCtx.fill();
   }
}
