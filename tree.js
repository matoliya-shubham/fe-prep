/**
Tree is a non linear data structure
In tree data structure we have nodes and edges
In tree we have root node and leaf node
Every node can have n number of child nodes if it is not it will be called a leaf node
A tree having only two child nodes (left child, right child) is called a binary tree
It’s a foundational data structure used in many algorithms and systems (search, indexing, expression parsing, heaps, etc.).

•	Full (proper) binary tree: every node has 0 or 2 children.
•	Perfect binary tree: all internal nodes have 2 children and all leaves are at same depth. (Total nodes = 2^(h+1)-1)
•	Complete binary tree: all levels filled except possibly last, and last level filled left-to-right. (Heaps use this)
•	Balanced binary tree: heights of left & right subtrees of every node differ by at most 1 (AVL definition).
•	Degenerate (skewed) tree: every internal node has exactly 1 child — behaves like a linked list.

Binary Search Tree (BST)
A BST is a binary tree with ordering property:
	•	left subtree values ≤ node < right subtree values (variants exist with strict < or ≤).
This property allows efficient search, insert, delete.
*/

// Node
class Node {
  constructor(val = null, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// Tree
let node = new Node();

class BST {
  constructor() {
    this.root = null;
  }

  isTreeEmpty() {
    return this.root === null;
  }

  makeTree(val) {
    // any value will be stored as a node
    let newNode = new Node(val);
    if (this.isTreeEmpty()) {
      this.root = newNode;
    } else {
      this.insertNode(this.root, newNode);
    }
  }

  insertNode(root, node) {
    if (node.val <= root.val) {
      if (root.left == null) {
        root.left = node.val;
      } else {
        this.insertNode(root.left, node);
      }
    } else {
      if (node.right == null) {
        root.right = node.val;
      } else {
        this.insertNode(root.right, node);
      }
    }
  }

  searchNode(root, val) {
    if (root == null) {
      return false;
    } else if (val == root) {
      return true;
    } else if (val < root) {
      this.searchNode(root.left, val);
    } else {
      this.searchNode(root.right, val);
    }
  }
}
