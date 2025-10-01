// const stdin = process.stdin
// .on( 'data', msg => console.log('terminal message', msg)) 


// const stdout = process.stdout
// .on('data', msg => console.log(msg.toString().toUpperCase()))

// stdin.pipe(stdout)

// node -e "process.stdout.write(crypto.randomBytes(1e9))" > bi
// g.file

import http from 'http'
import { createReadStream } from 'fs'
http.createServer( (req, res) => {
    createReadStream('big.file')
    .pipe(res)

}).listen(3000)
.on('listening', () => console.log('listening'))