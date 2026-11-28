# 6. STACK DATA STRUCTURE IMPLEMENTATION

## 6.1 Introduction

A Stack is a linear data structure that stores elements in a particular order. It follows the Last In, First Out (LIFO) principle. This means that the last element added to the stack is the first element removed.

A stack allows elements to be added and removed from only one end, known as the top of the stack.

In this project, a Stack data structure was implemented using Python lists.

## 6.2 Objectives

The objectives of this implementation are:

1. To understand how the Stack data structure works.
2. To implement the Last In, First Out (LIFO) principle.
3. To perform common Stack operations using Python.
4. To handle attempts to remove or view elements from an empty stack.
5. To test the implementation using an interactive menu.

## 6.3 The LIFO Principle

LIFO means Last In, First Out.

For example, when the elements 10, 20, and 30 are inserted into a stack in that order, 30 becomes the top element.

The elements are removed in this order:

1. 30
2. 20
3. 10

This demonstrates that the last element inserted is the first element removed.

## 6.4 Python Implementation

The Stack was implemented using a Python class named `Stack`.

A Python list was used to store the elements. The end of the list represents the top of the stack.

The implementation contains the following methods:

- `__init__()`: Initializes an empty stack.
- `push()`: Adds an element to the top of the stack.
- `pop()`: Removes and returns the top element.
- `peek()`: Displays the top element without removing it.
- `is_empty()`: Checks whether the stack contains elements.
- `display()`: Displays all elements from top to bottom.

An interactive menu was also created to allow users to perform these operations.

## 6.5 Stack Operations

### Push Operation

The push operation adds a new element to the top of the stack.

Example:

If 10, 20, and 30 are pushed into the stack, 30 becomes the top element.

### Pop Operation

The pop operation removes the element at the top of the stack.

If the stack contains 10, 20, and 30, the pop operation removes 30 first.

The program also checks whether the stack is empty before attempting to remove an element.

### Peek Operation

The peek operation displays the top element without removing it.

For example, if the top element is 30, the program displays 30 while keeping it in the stack.

### Is Empty Operation

This operation checks whether the stack contains any elements.

It returns:

- `True` if the stack is empty.
- `False` if the stack contains one or more elements.

### Display Operation

The display operation prints all elements in the stack, starting from the top and moving downwards.

## 6.6 Algorithm

1. Start the program.
2. Create an empty stack.
3. Display the available Stack operations.
4. Ask the user to select an operation.
5. If the user selects Push, request an element and add it to the stack.
6. If the user selects Pop, remove the top element if the stack is not empty.
7. If the user selects Peek, display the top element without removing it.
8. If the user selects Display, show all stack elements.
9. If the user selects Check Empty, determine whether the stack is empty.
10. If the user selects Exit, terminate the program.
11. Repeat the menu until the user exits.

## 6.7 Testing and Results

The Stack implementation was tested using different operations and input conditions.

The following tests were successfully performed:

| Test                    | Expected Result                | Status |
| ----------------------- | ------------------------------ | ------ |
| Push 10, 20, 30 and 4   | All elements added             | Passed |
| Display stack           | 4, 30, 20, 10                  | Passed |
| Peek                    | Displays 4 without removing it | Passed |
| Check non-empty stack   | Returns False                  | Passed |
| Pop                     | Removes 4 first                | Passed |
| Display after Pop       | 30, 20, 10                     | Passed |
| Remove all elements     | Removes 30, 20, 10             | Passed |
| Pop from empty stack    | Displays an error message      | Passed |
| Check empty stack       | Returns True                   | Passed |
| Invalid menu selections | Displays an error message      | Passed |
| Exit                    | Terminates the program         | Passed |

The tests confirmed that the Stack implementation follows the LIFO principle and handles empty-stack conditions correctly.

## 6.8 Time and Space Complexity Analysis

The time complexity of the Stack operations is as follows:

| Operation | Time Complexity |
| --------- | --------------- |
| Push      | O(1) amortized  |
| Pop       | O(1)            |
| Peek      | O(1)            |
| Is Empty  | O(1)            |
| Display   | O(n)            |

The space complexity is O(n), where n represents the number of elements stored in the stack.

This is because the Python list stores all the elements added to the stack.

## 6.9 Conclusion

The Stack data structure was successfully implemented using Python.

The program demonstrated the LIFO principle through the Push, Pop, Peek, Is Empty, and Display operations.

Testing confirmed that the program works correctly, including when the stack is empty or an invalid menu option is selected.

This implementation improved understanding of linear data structures and how stacks are used to organize and manage data efficiently.
