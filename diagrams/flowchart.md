```mermaid
flowchart TD
    A[Start] --> B{Is string length <= 1?}
    B -- Yes --> C[Return string]
    B -- No --> D[Call reverseString(str.slice(1))]
    D --> E[Append first character to end]
    E --> F[Return result]
