// import EventEmitter from 'eventemitter3';

// export const globalEventEmitter = new EventEmitter();
import { NativeEventEmitter } from 'react-native';

export const globalEventEmitter = new NativeEventEmitter();
