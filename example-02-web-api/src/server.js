import http from 'http';
import {Readable} from 'stream'


function* run(){
    for(let i=0; i<=1e2; i++){  
        const data = {
            id: i,
            name: `User${i}`
        } 
        yield data
    }
}

function handler(req, res) {
    const readable = new Readable({
        read(){
            for(const item of run()){
                this.push(JSON.stringify(item) + '\n')
            }
            this.push(null)
        }
    })
    readable.pipe(res)
}

http.createServer(handler)
.listen(3000)
.on('listening', () => console.log('server is running on port 3000'));