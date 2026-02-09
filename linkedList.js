// A Linked List is a linear data structure where elements (called nodes) are linked together using pointers. Unlike arrays, linked lists don’t store elements in contiguous memory, and they don’t have indexes.

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }
  // Add Node at the end
  append(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
    return this;
  }
  // Add Node at start
  prepend(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.length++;
    return this;
  }
  // Print all values
  print() {
    let values = [];
    let current = this.head;
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    console.log(values.join("->"));
  }
  // get node at index
  get(index) {
    if (index < 0 || index >= this.length) return null;
    current = this.head;
    let count = 0;
    while (count < index) {
      current = current.next;
      count++;
    }
    return current;
  }
  // remove node by index
  remove(index) {
    if (index < 0 || index >= this.length) return null;
    if (index == 0) {
      this.head = this.head.next;
      this.length--;
      return;
    }
    const prevNode = this.get(index - 1);
    const nodeToRemove = prevNode.next;
    prevNode.next = nodeToRemove.next;
    if (index == this.length - 1) {
      this.tail = prevNode;
    }
    this.length--;
  }
  // insert Node at index
  insert(index, val) {
    if (index <= 0) return this.prepend(val);
    if (index >= this.length) return this.append(val);

    const newNode = new Node(val);
    const prevNode = this.get(index - 1);
    newNode.next = prevNode.next;
    prevNode.next = newNode;
    this.length++;
  }
  // Reverse Linked List
  reverse() {
    let prev = null;
    let curr = this.head;
    this.tail = this.head;

    while (curr) {
      const nextNode = curr.next;
      curr.next = prev;
      prev = curr;
      curr = nextNode;
    }
    this.head = prev;
    return this;
  }
}

let list = new LinkedList();
list.append(2);
list.append(3);
list.prepend(4);
list.prepend(5);
console.log(list.print());
