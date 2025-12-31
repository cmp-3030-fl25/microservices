// src/eventBus.js
import EventEmitter from "events";

class EventBus extends EventEmitter {
  async publish(event, data) {
    this.emit(event, data);
  }

  subscribe(event, handler) {
    this.on(event, handler);
  }
}

export const eventBus = new EventBus();
