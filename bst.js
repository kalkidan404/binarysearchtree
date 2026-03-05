
class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}


class Tree {
    constructor(array) {
        this.root = this.buildTree(array);
    }

    
    buildTree(array) {
        if (!array || array.length === 0) return null;
        const sorted = [...new Set(array)].sort((a, b) => a - b); // remove duplicates + sort
        return this._buildTreeHelper(sorted, 0, sorted.length - 1);
    }

    _buildTreeHelper(arr, start, end) {
        if (start > end) return null;
        const mid = Math.floor((start + end) / 2);
        const node = new Node(arr[mid]);
        node.left = this._buildTreeHelper(arr, start, mid - 1);
        node.right = this._buildTreeHelper(arr, mid + 1, end);
        return node;
    }


    insert(value, node = this.root) {
        if (!node) return new Node(value);
        if (value < node.data) node.left = this.insert(value, node.left);
        else if (value > node.data) node.right = this.insert(value, node.right);
        return node;
    }


    includes(value, node = this.root) {
        if (!node) return false;
        if (node.data === value) return true;
        if (value < node.data) return this.includes(value, node.left);
        return this.includes(value, node.right);
    }

    
    deleteItem(value, node = this.root) {
        if (!node) return null;
        if (value < node.data) node.left = this.deleteItem(value, node.left);
        else if (value > node.data) node.right = this.deleteItem(value, node.right);
        else {
            
            if (!node.left) return node.right;
            if (!node.right) return node.left;

            let temp = this._minValueNode(node.right);
            node.data = temp.data;
            node.right = this.deleteItem(temp.data, node.right);
        }
        return node;
    }

    _minValueNode(node) {
        while (node.left) node = node.left;
        return node;
    }

    levelOrderForEach(callback) {
        if (!callback) throw new Error("Callback required");
        const queue = [];
        if (this.root) queue.push(this.root);
        while (queue.length) {
            let current = queue.shift();
            callback(current.data);
            if (current.left) queue.push(current.left);
            if (current.right) queue.push(current.right);
        }
    }

    
    inOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error("Callback required");
        if (!node) return;
        this.inOrderForEach(callback, node.left);
        callback(node.data);
        this.inOrderForEach(callback, node.right);
    }

    
    preOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error("Callback required");
        if (!node) return;
        callback(node.data);
        this.preOrderForEach(callback, node.left);
        this.preOrderForEach(callback, node.right);
    }


    postOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error("Callback required");
        if (!node) return;
        this.postOrderForEach(callback, node.left);
        this.postOrderForEach(callback, node.right);
        callback(node.data);
    }

    height(value, node = this.root) {
        if (!node) return -1;
        if (node.data === value) return this._heightHelper(node);
        if (value < node.data) return this.height(value, node.left);
        return this.height(value, node.right);
    }

    _heightHelper(node) {
        if (!node) return -1;
        return 1 + Math.max(this._heightHelper(node.left), this._heightHelper(node.right));
    }

    
    depth(value, node = this.root, currentDepth = 0) {
        if (!node) return undefined;
        if (node.data === value) return currentDepth;
        if (value < node.data) return this.depth(value, node.left, currentDepth + 1);
        return this.depth(value, node.right, currentDepth + 1);
    }

    
    isBalanced(node = this.root) {
        if (!node) return true;
        const leftHeight = this._heightHelper(node.left);
        const rightHeight = this._heightHelper(node.right);
        return (
            Math.abs(leftHeight - rightHeight) <= 1 &&
            this.isBalanced(node.left) &&
            this.isBalanced(node.right)
        );
    }


    rebalance() {
        const values = [];
        this.inOrderForEach((val) => values.push(val));
        this.root = this.buildTree(values);
    }


    prettyPrint(node = this.root, prefix = '', isLeft = true) {
        if (!node) return;
        this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
        this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
}


const randomArray = Array.from({ length: 15 }, () => Math.floor(Math.random() * 100));
const tree = new Tree(randomArray);

console.log("Initial tree:");
tree.prettyPrint();
console.log("Is balanced?", tree.isBalanced());

console.log("Level order:");
tree.levelOrderForEach((val) => console.log(val));

console.log("Preorder:");
tree.preOrderForEach((val) => console.log(val));

console.log("Inorder:");
tree.inOrderForEach((val) => console.log(val));

console.log("Postorder:");
tree.postOrderForEach((val) => console.log(val));


[101, 102, 150, 200].forEach((n) => tree.insert(n));

console.log("After adding large numbers:");
tree.prettyPrint();
console.log("Is balanced?", tree.isBalanced());


tree.rebalance();
console.log("After rebalance:");
tree.prettyPrint();
console.log("Is balanced?", tree.isBalanced());