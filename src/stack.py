# Define a class to represent a Stack data structure.
class Stack:

    # Initialize an empty stack when an object is created.
    def __init__(self):

        # Create an empty list to store stack elements.
        self.items = []
            # Add a new element to the top of the stack.
    def push(self, item):

        # Append the new item to the end of the list.
        self.items.append(item)

        # Confirm that the item was added successfully.
        print(f"{item} was pushed onto the stack.")
            # Remove the top element from the stack.
    def pop(self):

        # Check whether the stack contains any elements.
        if self.is_empty():

            # Display a message if there is nothing to remove.
            print("Stack is empty. Cannot pop an element.")

            # Return None because no element was removed.
            return None

        # Remove and return the last element in the list.
        removed_item = self.items.pop()

        # Display the element that was removed.
        print(f"{removed_item} was removed from the stack.")

        # Return the removed element to the caller.
        return removed_item

        # View the top element without removing it.
    def peek(self):

        # Check whether the stack is empty.
        if self.is_empty():

            # Display a message if there is no top element.
            print("Stack is empty. Nothing to peek.")

            # Return None because the stack has no elements.
            return None

        # Get the last element without removing it.
        top_item = self.items[-1]

        # Display the top element.
        print(f"Top element is: {top_item}")

        # Return the top element.
        return top_item

        # Check whether the stack contains any elements.
    def is_empty(self):

        # Return True if the stack has no elements.
        return len(self.items) == 0

        # Display all elements currently stored in the stack.
    def display(self):

        # Check whether the stack has no elements.
        if self.is_empty():

            # Inform the user that the stack is empty.
            print("Stack is empty.")

            # Stop this method because there are no elements to display.
            return

        # Display a heading for the stack contents.
        print("Stack elements (top to bottom):")

        # Loop through the stack from the last element to the first.
        for item in reversed(self.items):

            # Display each element on a separate line.
            print(item)



            # Define the main function that controls the stack program.
def main():

    # Create an object of the Stack class.
    stack = Stack()

    # Keep displaying the menu until the user chooses to exit.
    while True:

        # Display the stack menu.
        print("\n========== STACK OPERATIONS ==========")
        print("1. Push an element")
        print("2. Pop an element")
        print("3. Peek at the top element")
        print("4. Display stack")
        print("5. Check if stack is empty")
        print("6. Exit")

        # Ask the user to select an operation.
        choice = input("Enter your choice (1-6): ")

        # Check whether the user selected the Push operation.
        if choice == "1":

            # Ask the user to enter the element to add.
            item = input("Enter the element to push: ")

            # Add the element to the stack.
            stack.push(item)

        # Check whether the user selected the Pop operation.
        elif choice == "2":

            # Remove the top element from the stack.
            stack.pop()

        # Check whether the user selected the Peek operation.
        elif choice == "3":

            # Display the top element without removing it.
            stack.peek()

        # Check whether the user selected the Display operation.
        elif choice == "4":

            # Display all elements in the stack.
            stack.display()

        # Check whether the user selected the Empty Check operation.
        elif choice == "5":

            # Check and display whether the stack is empty.
            print(f"Is the stack empty? {stack.is_empty()}")

        # Check whether the user selected Exit.
        elif choice == "6":

            # Display an exit message.
            print("Exiting the Stack program. Goodbye!")

            # Stop the menu loop.
            break

        # Handle any menu choice that is not between 1 and 6.
        else:

            # Inform the user that the selection is invalid.
            print("Invalid choice! Please select a number from 1 to 6.")


            # Run the main function when this file is executed directly.
if __name__ == "__main__":

    # Start the interactive Stack program.
    main()