import Node from "./node.js";

export default class LinkedList {
    #head = null;
    #tail = null;
    #size = 0;

    append(value) {
        const newNode = new Node(value);

        if (!this.#size) this.#head = this.#tail = newNode;
        else this.#tail = this.#tail.nextNode = newNode;

        this.#size++;
    }

    prepend(value) {
        const newNode = new Node(value, this.#head);

        if (!this.#size) this.#head = this.#tail = newNode;
        else this.#head = newNode;

        this.#size++;
    }

    at(index) {
        if (index < 0 || index >= this.#size) return null;

        let current = this.#head;
        for (let i = 1; i <= index; i++) current = current.nextNode;

        return current;
    }

    pop() {
        if (!this.#size) return;

        if (this.#size == 1) {
            this.#head = this.#tail = null;
        } else {
            const nodeBeforeLast = this.at(this.#size - 2);
            nodeBeforeLast.nextNode = null;
            this.#tail = nodeBeforeLast;
        }

        this.#size--;
    }

    contains(value) {
        if (!this.#size) return false;

        let current = this.#head;

        while (current) {
            if (current.value === value) return true;
            current = current.nextNode;
        }

        return false;
    }

    find(callback) {
        let current = this.#head;

        for (let i = 0; i < this.#size; i++) {
            if (callback(current.value, i)) return i;
            current = current.nextNode;
        }

        return null;
    }

    toString() {
        let string = "";
        let current = this.#head;

        for (let i = 0; i < this.#size; i++) {
            string += `( ${current.value} ) -> `;
            current = current.nextNode;
        }

        return string + "null";
    }

    insertAt(value, index) {
        if (index < 0 || index > this.#size) return;

        if (index == 0) this.prepend(value);
        else if (index == this.#size) this.append(value);
        else {
            const nodeToInsertAfter = this.at(index - 1);
            const newNode = new Node(value, nodeToInsertAfter.nextNode);
            nodeToInsertAfter.nextNode = newNode;

            this.#size++;
        }
    }

    removeAt(index) {
        if (index < 0 || index >= this.#size) return;

        if (index == this.#size - 1) {
            this.pop();
            return;
        }

        if (index == 0) this.#head = this.#head.nextNode;
        else {
            const nodeBeforeToRemove = this.at(index - 1);
            nodeBeforeToRemove.nextNode = nodeBeforeToRemove.nextNode.nextNode;
        }

        this.#size--;
    }

    get size() {
        return this.#size;
    }
}
