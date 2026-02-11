//% color="#FF0000"
//% block="LamomoRObot"
namespace Motor {
    
    export enum Motor {
        //% block="Motor A"
        A = 1,
        //% block="Motor B"
        B = 2,
        //% block="Motor C"
        C = 3,
        //% block="Motor D"
        D = 4,
    }
    export enum Direction {
        //% block="Forward"
    Forward = 0,
        //% block="Backward"
    Backward = 1,
    }

    function runMotor(motor: Motor, direction: Direction, speed: Number) {
        speed = Math.clamp(0, 100, speed)
        let Dir = direction == Direction.Forward ? 1 : 0

        switch (motor) {
            case Motor.A:
            pins.digitalWritePin(DigitalPin.P1, Dir)
            pins.digitalWritePin(DigitalPin.P2, speed)
            break
            case Motor.B:
            pins.digitalWritePin(DigitalPin.P8, Dir)
            pins.digitalWritePin(DigitalPin.P13, speed)
            break
            case Motor.C:
            pins.digitalWritePin(DigitalPin.P14, Dir)
            pins.digitalWritePin(DigitalPin.P15, speed)
            break
            case Motor.D:
            pins.digitalWritePin(DigitalPin.P16, Dir)
            pins.digitalWritePin(DigitalPin.P0, speed)
            break
        }
    }

    //% block="run motor %motor direction %direction speed %speed"
    //%speed.min=0 speed.max=100
    export function runSingle(motor: Motor, direction: Direction, speed: number){ runMotor(motor, direction ,speed)
    }

    //% block="stop motor %motor"
    export function stopSingle(motor:Motor){
        switch (motor) {
            case Motor.A:
            pins.digitalWritePin(AnalogPin.P12, 0)
            break
            case Motor.B:
            pins.digitalWritePin(AnalogPin.P14, 0)
            break 
            case Motor.C:
            pins.digitalWritePin(AnalogPin.P16, 0)
            break
            case Motor.D:
            pins.digitalWritePin(AnalogPin.P2, 0)
            break   
       }
        
    }