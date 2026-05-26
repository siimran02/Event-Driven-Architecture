//modules

const fs = require('fs')
const os = require('os')

//class

const EventEmitter = require('events')

class Logger extends EventEmitter{
    log(message){
        this.emit('message',{message}) //emit builtin method
    }

}
//obj of class logger
const logger = new Logger()
const logFile = './eventlog.txt'

const logToFile = (event)=>{
    const logMessage = `${new Date().toISOString()} - ${event.message} \n`
    fs.appendFileSync(logFile,logMessage)
}

logger.on('message',logToFile)

setInterval(()=>{
    const memoryUsage = (os.freemem() / os.totalmem())*100
    logger.log(`Currrent memory usage:${memoryUsage.toFixed(2)}`)
},3000)

logger.log('Application started')
logger.log('Application ')
