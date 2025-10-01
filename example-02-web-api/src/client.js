import { createWriteStream } from 'fs'
import {get} from 'http'
import { Transform, Writable } from 'stream'
const url = "http://localhost:3000"



const getHttpStream = () => new Promise(resolve => {
    get(url, res => {
        resolve(res)
    })
})

const stream = await getHttpStream()
const transformedStream = Transform({
    objectMode: true,
    transform(chunk,encoding,callback){
        const item = JSON.parse(chunk)
        const isEven = item.id % 2 === 0
        item.processed = isEven
        callback(null, JSON.stringify(item))
    }
        
})

const transformedStreamEven = Transform({
    objectMode: true,
    transform(chunk, encoding, callback){
        const item = JSON.parse(chunk)
        if(item.processed){
            callback(null, JSON.stringify(item) + '\n')
        } else {
            callback()
        }
    }
})

const writebleStream = Writable({
        objectMode: true,
        write(chunk, encoding, callback){
            createWriteStream('output.log', {flags: 'a'}).write(chunk)  
            callback()
        }   
    
})

stream
.pipe(transformedStream)
.pipe(transformedStreamEven)
.pipe(writebleStream)