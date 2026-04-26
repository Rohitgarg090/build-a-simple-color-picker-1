# Color Picker App Data Model

erDiagram
    User ||--o{ SavedColor : has

    User {
        string id PK
        string email UK
        string name
        datetime createdAt
        datetime updatedAt
    }

    SavedColor {
        string id PK
        string name
        string hexValue
        string rgbValue
        string hslValue
        string userId FK "User can save multiple colors"
        datetime createdAt
        datetime updatedAt
    }