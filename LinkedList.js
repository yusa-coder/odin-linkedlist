import Node from './Node.js';

class LinkedList {
  constructor() {
    this.head = null;
    this.length = 0;
  }

  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.nextNode) {
        current = current.nextNode;
      }
      current.nextNode = newNode;
    }
    this.length++;
  }

  prepend(value) {
    const newNode = new Node(value);
    newNode.nextNode = this.head;
    this.head = newNode;
    this.length++;
  }

  size() {
    return this.length;
  }

  head() {
    return this.head ? this.head.value : undefined;
  }

  tail() {
    if (!this.head) return undefined;
    let current = this.head;
    while (current.nextNode) {
      current = current.nextNode;
    }
    return current.value;
  }

  at(index) {
    if (index < 0 || index >= this.length) return undefined;
    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current.nextNode;
    }
    return current.value;
  }

  pop() {
    if (!this.head) return undefined;
    const value = this.head.value;
    this.head = this.head.nextNode;
    this.length--;
    return value;
  }

  contains(value) {
    let current = this.head;
    while (current) {
      if (current.value === value) return true;
      current = current.nextNode;
    }
    return false;
  }

  findIndex(value) {
    let current = this.head;
    let index = 0;
    while (current) {
      if (current.value === value) return index;
      current = current.nextNode;
      index++;
    }
    return -1;
  }

  toString() {
    if (!this.head) return "";
    let str = "";
    let current = this.head;
    while (current) {
      str += `( ${current.value} ) -> `;
      current = current.nextNode;
    }
    str += "null";
    return str;
  }

  insertAt(index, ...values) {
    if (index < 0 || index > this.length) {
      throw new RangeError("Index out of bounds");
    }
    if (values.length === 0) return;

    const newHead = new Node(values[0]);
    let newTail = newHead;
    for (let i = 1; i < values.length; i++) {
      newTail.nextNode = new Node(values[i]);
      newTail = newTail.nextNode;
    }

    if (index === 0) {
      newTail.nextNode = this.head;
      this.head = newHead;
    } else {
      let prev = this.head;
      for (let i = 0; i < index - 1; i++) {
        prev = prev.nextNode;
      }
      newTail.nextNode = prev.nextNode;
      prev.nextNode = newHead;
    }

    this.length += values.length;
  }

  removeAt(index) {
    if (index < 0 || index >= this.length) {
      throw new RangeError("Index out of bounds");
    }

    if (index === 0) {
      return this.pop(); 
    }

    let prev = this.head;
    for (let i = 0; i < index - 1; i++) {
      prev = prev.nextNode;
    }
    
    const removedValue = prev.nextNode.value;
    prev.nextNode = prev.nextNode.nextNode;
    this.length--;
    
    return removedValue;
  }
}

export default LinkedList;