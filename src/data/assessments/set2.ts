import type { CourseAssessmentMap } from "@/data/courseLabTypes";

// Labs adapted from the course exercises; questions grounded in its curriculum.
const set2: CourseAssessmentMap = {
  "php": {
    "labs": [
      {
        "title": "Array stats",
        "level": "Starter",
        "scenario": "Write a function that takes an array of numbers and returns an associative array with min, max and average.",
        "tasks": [
          "Review the PHP lessons relevant to this task and identify the required inputs and outputs.",
          "Write a function that takes an array of numbers and returns an associative array with min, max and average.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which PHP concepts your solution uses and why."
        ],
        "language": "php",
        "successCriteria": [
          "Your solution satisfies this brief: Write a function that takes an array of numbers and returns an associative array with min, max and average.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `min()`, `max()` and `array_sum()/count()`."
      },
      {
        "title": "Form validator",
        "level": "Core",
        "scenario": "Validate a submitted email and age from `$_POST`, returning error messages for invalid input.",
        "tasks": [
          "Review the PHP lessons relevant to this task and identify the required inputs and outputs.",
          "Validate a submitted email and age from `$_POST`, returning error messages for invalid input.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which PHP concepts your solution uses and why."
        ],
        "language": "php",
        "successCriteria": [
          "Your solution satisfies this brief: Validate a submitted email and age from `$_POST`, returning error messages for invalid input.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `filter_var($email, FILTER_VALIDATE_EMAIL)`."
      },
      {
        "title": "Prepared statement lookup",
        "level": "Challenge",
        "scenario": "Write a PDO query that fetches a user by ID using a prepared statement with a bound parameter.",
        "tasks": [
          "Review the PHP lessons relevant to this task and identify the required inputs and outputs.",
          "Write a PDO query that fetches a user by ID using a prepared statement with a bound parameter.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which PHP concepts your solution uses and why."
        ],
        "language": "php",
        "successCriteria": [
          "Your solution satisfies this brief: Write a PDO query that fetches a user by ID using a prepared statement with a bound parameter.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "`$stmt = $pdo->prepare('SELECT * FROM users WHERE id = ?'); $stmt->execute([$id]);`"
      }
    ],
    "quiz": [
      {
        "q": "Which PHP concept best matches this task? Write PHP inside `<?php ?>` tags and output content with `echo`/`print`.",
        "options": [
          "Syntax and echo",
          "Variables and types",
          "Control flow",
          "Functions"
        ],
        "answer": 0,
        "explain": "Syntax and echo: Write PHP inside `<?php ?>` tags and output content with `echo`/`print`."
      },
      {
        "q": "Which PHP concept best matches this task? Use `if`/`elseif`/`else`, `switch`, and `for`/`foreach`/`while` loops.",
        "options": [
          "Functions",
          "Control flow",
          "Arrays",
          "Forms and $_POST"
        ],
        "answer": 1,
        "explain": "Control flow: Use `if`/`elseif`/`else`, `switch`, and `for`/`foreach`/`while` loops."
      },
      {
        "q": "Which PHP concept best matches this task? Read submitted form data from the `$_POST` superglobal in a handling script.",
        "options": [
          "Validation",
          "Sessions and cookies",
          "Forms and $_POST",
          "File uploads"
        ],
        "answer": 2,
        "explain": "Forms and $_POST: Read submitted form data from the `$_POST` superglobal in a handling script."
      },
      {
        "q": "Which PHP concept best matches this task? Start a session with `session_start()` and store/retrieve values in `$_SESSION`, and set cookies with `setcookie`.",
        "options": [
          "File uploads",
          "Includes and templates",
          "PDO and MySQL",
          "Sessions and cookies"
        ],
        "answer": 3,
        "explain": "Sessions and cookies: Start a session with `session_start()` and store/retrieve values in `$_SESSION`, and set cookies with `setcookie`."
      },
      {
        "q": "Which PHP concept best matches this task? Connect to MySQL using `PDO` and run queries against a database.",
        "options": [
          "PDO and MySQL",
          "Prepared statements",
          "CRUD app",
          "Errors and logging"
        ],
        "answer": 0,
        "explain": "PDO and MySQL: Connect to MySQL using `PDO` and run queries against a database."
      },
      {
        "q": "Which PHP concept best matches this task? Build create, read, update and delete flows against a database table using PDO.",
        "options": [
          "Errors and logging",
          "CRUD app",
          "JSON APIs",
          "Composer"
        ],
        "answer": 1,
        "explain": "CRUD app: Build create, read, update and delete flows against a database table using PDO."
      },
      {
        "q": "Which PHP concept best matches this task? Manage dependencies with `composer.json` and autoload classes via `composer require`.",
        "options": [
          "Namespaces",
          "OOP in PHP",
          "Composer",
          "PSR standards"
        ],
        "answer": 2,
        "explain": "Composer: Manage dependencies with `composer.json` and autoload classes via `composer require`."
      },
      {
        "q": "Which PHP concept best matches this task? Define classes with properties, constructors and methods, and use interfaces for polymorphism.",
        "options": [
          "PSR standards",
          "Testing with PHPUnit",
          "Syntax and echo",
          "OOP in PHP"
        ],
        "answer": 3,
        "explain": "OOP in PHP: Define classes with properties, constructors and methods, and use interfaces for polymorphism."
      }
    ]
  },
  "ruby": {
    "labs": [
      {
        "title": "Enumerable transform",
        "level": "Starter",
        "scenario": "Given an array of numbers, use `map` and `select` to return only the squares of the even numbers.",
        "tasks": [
          "Review the Ruby lessons relevant to this task and identify the required inputs and outputs.",
          "Given an array of numbers, use `map` and `select` to return only the squares of the even numbers.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Ruby concepts your solution uses and why."
        ],
        "language": "ruby",
        "successCriteria": [
          "Your solution satisfies this brief: Given an array of numbers, use `map` and `select` to return only the squares of the even numbers.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "`nums.select(&:even?).map { |n| n ** 2 }`"
      },
      {
        "title": "Custom each with a block",
        "level": "Core",
        "scenario": "Write a method `each_pair` that yields consecutive pairs of an array to a block.",
        "tasks": [
          "Review the Ruby lessons relevant to this task and identify the required inputs and outputs.",
          "Write a method `each_pair` that yields consecutive pairs of an array to a block.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Ruby concepts your solution uses and why."
        ],
        "language": "ruby",
        "successCriteria": [
          "Your solution satisfies this brief: Write a method `each_pair` that yields consecutive pairs of an array to a block.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Iterate with `array.each_cons(2) { |a, b| yield a, b }`."
      },
      {
        "title": "Module mixin",
        "level": "Challenge",
        "scenario": "Create a `Greetable` module with a `greet` method, and include it in two different classes.",
        "tasks": [
          "Review the Ruby lessons relevant to this task and identify the required inputs and outputs.",
          "Create a `Greetable` module with a `greet` method, and include it in two different classes.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Ruby concepts your solution uses and why."
        ],
        "language": "ruby",
        "successCriteria": [
          "Your solution satisfies this brief: Create a `Greetable` module with a `greet` method, and include it in two different classes.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "`include Greetable` inside the class body makes the module's methods instance methods."
      }
    ],
    "quiz": [
      {
        "q": "Which Ruby concept best matches this task? Experiment interactively in `irb` and run a `.rb` file with `ruby script.rb`.",
        "options": [
          "irb and your first script",
          "Variables",
          "Strings and symbols",
          "Control flow"
        ],
        "answer": 0,
        "explain": "irb and your first script: Experiment interactively in `irb` and run a `.rb` file with `ruby script.rb`."
      },
      {
        "q": "Which Ruby concept best matches this task? Interpolate strings with `#{}` and distinguish mutable `String`s from immutable `:symbols`.",
        "options": [
          "Control flow",
          "Strings and symbols",
          "Methods",
          "Arrays"
        ],
        "answer": 1,
        "explain": "Strings and symbols: Interpolate strings with `#{}` and distinguish mutable `String`s from immutable `:symbols`."
      },
      {
        "q": "Which Ruby concept best matches this task? Manipulate arrays with `push`, `map`, `select` and other Enumerable-backed methods.",
        "options": [
          "Hashes",
          "Blocks",
          "Arrays",
          "Enumerable"
        ],
        "answer": 2,
        "explain": "Arrays: Manipulate arrays with `push`, `map`, `select` and other Enumerable-backed methods."
      },
      {
        "q": "Which Ruby concept best matches this task? Pass a block to a method with `do...end` or `{ }` and yield to it with `yield`.",
        "options": [
          "Enumerable",
          "Procs and lambdas",
          "Classes",
          "Blocks"
        ],
        "answer": 3,
        "explain": "Blocks: Pass a block to a method with `do...end` or `{ }` and yield to it with `yield`."
      },
      {
        "q": "Which Ruby concept best matches this task? Define a class with `initialize`, instance variables (`@var`), and instance methods.",
        "options": [
          "Classes",
          "Modules and mixins",
          "Attribute accessors",
          "Exceptions"
        ],
        "answer": 0,
        "explain": "Classes: Define a class with `initialize`, instance variables (`@var`), and instance methods."
      },
      {
        "q": "Which Ruby concept best matches this task? Use `attr_accessor`/`attr_reader` to generate getter/setter methods for instance variables.",
        "options": [
          "Exceptions",
          "Attribute accessors",
          "Metaprogramming intro",
          "Gems and Bundler"
        ],
        "answer": 1,
        "explain": "Attribute accessors: Use `attr_accessor`/`attr_reader` to generate getter/setter methods for instance variables."
      },
      {
        "q": "Which Ruby concept best matches this task? Declare dependencies in a `Gemfile` and install them with `bundle install`.",
        "options": [
          "File I/O",
          "RSpec testing",
          "Gems and Bundler",
          "Rake tasks"
        ],
        "answer": 2,
        "explain": "Gems and Bundler: Declare dependencies in a `Gemfile` and install them with `bundle install`."
      },
      {
        "q": "Which Ruby concept best matches this task? Write `describe`/`it` blocks and assertions with `expect(...).to eq(...)` in RSpec.",
        "options": [
          "Rake tasks",
          "Building a CLI",
          "irb and your first script",
          "RSpec testing"
        ],
        "answer": 3,
        "explain": "RSpec testing: Write `describe`/`it` blocks and assertions with `expect(...).to eq(...)` in RSpec."
      }
    ]
  },
  "kotlin": {
    "labs": [
      {
        "title": "Null-safe parser",
        "level": "Starter",
        "scenario": "Write a function that safely parses a nullable string to an `Int?`, returning 0 if parsing fails.",
        "tasks": [
          "Review the Kotlin lessons relevant to this task and identify the required inputs and outputs.",
          "Write a function that safely parses a nullable string to an `Int?`, returning 0 if parsing fails.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Kotlin concepts your solution uses and why."
        ],
        "language": "kotlin",
        "successCriteria": [
          "Your solution satisfies this brief: Write a function that safely parses a nullable string to an `Int?`, returning 0 if parsing fails.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `str?.toIntOrNull() ?: 0`."
      },
      {
        "title": "Data class copy",
        "level": "Core",
        "scenario": "Define a `data class User(name: String, age: Int)` and create a modified copy with a different age using `.copy()`.",
        "tasks": [
          "Review the Kotlin lessons relevant to this task and identify the required inputs and outputs.",
          "Define a `data class User(name: String, age: Int)` and create a modified copy with a different age using `.copy()`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Kotlin concepts your solution uses and why."
        ],
        "language": "kotlin",
        "successCriteria": [
          "Your solution satisfies this brief: Define a `data class User(name: String, age: Int)` and create a modified copy with a different age using `.copy()`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "`val older = user.copy(age = user.age + 1)`"
      },
      {
        "title": "Sealed class result",
        "level": "Challenge",
        "scenario": "Model a `Result` sealed class with `Success(data)` and `Failure(error)` variants, handled with an exhaustive `when`.",
        "tasks": [
          "Review the Kotlin lessons relevant to this task and identify the required inputs and outputs.",
          "Model a `Result` sealed class with `Success(data)` and `Failure(error)` variants, handled with an exhaustive `when`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Kotlin concepts your solution uses and why."
        ],
        "language": "kotlin",
        "successCriteria": [
          "Your solution satisfies this brief: Model a `Result` sealed class with `Success(data)` and `Failure(error)` variants, handled with an exhaustive `when`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "The compiler enforces exhaustiveness only if `Result` is `sealed`."
      }
    ],
    "quiz": [
      {
        "q": "Which Kotlin concept best matches this task? Install Kotlin tooling and run a `.kt` file with `kotlinc` or via IntelliJ IDEA.",
        "options": [
          "Setup",
          "val vs var",
          "Null safety",
          "Functions"
        ],
        "answer": 0,
        "explain": "Setup: Install Kotlin tooling and run a `.kt` file with `kotlinc` or via IntelliJ IDEA."
      },
      {
        "q": "Which Kotlin concept best matches this task? Distinguish nullable `String?` from non-null `String`, and use the safe-call operator `?.` and Elvis operator `?:`.",
        "options": [
          "Functions",
          "Null safety",
          "Control flow",
          "Classes and data classes"
        ],
        "answer": 1,
        "explain": "Null safety: Distinguish nullable `String?` from non-null `String`, and use the safe-call operator `?.` and Elvis operator `?:`."
      },
      {
        "q": "Which Kotlin concept best matches this task? Define classes with primary constructors, and use `data class` for automatic `equals`/`hashCode`/`copy`.",
        "options": [
          "Sealed classes",
          "Extension functions",
          "Classes and data classes",
          "Collections"
        ],
        "answer": 2,
        "explain": "Classes and data classes: Define classes with primary constructors, and use `data class` for automatic `equals`/`hashCode`/`copy`."
      },
      {
        "q": "Which Kotlin concept best matches this task? Add new functions to existing types using `fun String.shout() = ...` syntax.",
        "options": [
          "Collections",
          "Lambdas",
          "Suspend functions",
          "Extension functions"
        ],
        "answer": 3,
        "explain": "Extension functions: Add new functions to existing types using `fun String.shout() = ...` syntax."
      },
      {
        "q": "Which Kotlin concept best matches this task? Mark long-running functions with `suspend` so they can be paused and resumed by coroutines.",
        "options": [
          "Suspend functions",
          "Scopes",
          "Flows",
          "Error handling"
        ],
        "answer": 0,
        "explain": "Suspend functions: Mark long-running functions with `suspend` so they can be paused and resumed by coroutines."
      },
      {
        "q": "Which Kotlin concept best matches this task? Emit and collect asynchronous streams of values with `Flow<T>` and `collect`.",
        "options": [
          "Error handling",
          "Flows",
          "Testing coroutines",
          "Project structure"
        ],
        "answer": 1,
        "explain": "Flows: Emit and collect asynchronous streams of values with `Flow<T>` and `collect`."
      },
      {
        "q": "Which Kotlin concept best matches this task? Understand a typical Android project's module layout, manifest and Gradle build files.",
        "options": [
          "Activities",
          "Jetpack Compose basics",
          "Project structure",
          "State"
        ],
        "answer": 2,
        "explain": "Project structure: Understand a typical Android project's module layout, manifest and Gradle build files."
      },
      {
        "q": "Which Kotlin concept best matches this task? Build UI declaratively with `@Composable` functions like `Text` and `Column`.",
        "options": [
          "State",
          "Networking",
          "Setup",
          "Jetpack Compose basics"
        ],
        "answer": 3,
        "explain": "Jetpack Compose basics: Build UI declaratively with `@Composable` functions like `Text` and `Column`."
      }
    ]
  },
  "swift": {
    "labs": [
      {
        "title": "Optional chaining",
        "level": "Starter",
        "scenario": "Write a function that safely accesses a nested optional property and returns a default if any link is nil.",
        "tasks": [
          "Review the Swift lessons relevant to this task and identify the required inputs and outputs.",
          "Write a function that safely accesses a nested optional property and returns a default if any link is nil.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Swift concepts your solution uses and why."
        ],
        "language": "swift",
        "successCriteria": [
          "Your solution satisfies this brief: Write a function that safely accesses a nested optional property and returns a default if any link is nil.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Chain `?.` calls and finish with `?? defaultValue`."
      },
      {
        "title": "Enum with associated values",
        "level": "Core",
        "scenario": "Model a `NetworkResult` enum with `.success(String)` and `.failure(Error)` cases, and switch over it.",
        "tasks": [
          "Review the Swift lessons relevant to this task and identify the required inputs and outputs.",
          "Model a `NetworkResult` enum with `.success(String)` and `.failure(Error)` cases, and switch over it.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Swift concepts your solution uses and why."
        ],
        "language": "swift",
        "successCriteria": [
          "Your solution satisfies this brief: Model a `NetworkResult` enum with `.success(String)` and `.failure(Error)` cases, and switch over it.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `case .success(let data):` to bind the associated value."
      },
      {
        "title": "Codable model",
        "level": "Challenge",
        "scenario": "Define a `struct User: Codable` and decode a sample JSON string into an instance.",
        "tasks": [
          "Review the Swift lessons relevant to this task and identify the required inputs and outputs.",
          "Define a `struct User: Codable` and decode a sample JSON string into an instance.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Swift concepts your solution uses and why."
        ],
        "language": "swift",
        "successCriteria": [
          "Your solution satisfies this brief: Define a `struct User: Codable` and decode a sample JSON string into an instance.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "`JSONDecoder().decode(User.self, from: jsonData)`"
      }
    ],
    "quiz": [
      {
        "q": "Which Swift concept best matches this task? Experiment with Swift code interactively in an Xcode Playground with live results.",
        "options": [
          "Playgrounds",
          "Constants and variables",
          "Optionals",
          "Functions"
        ],
        "answer": 0,
        "explain": "Playgrounds: Experiment with Swift code interactively in an Xcode Playground with live results."
      },
      {
        "q": "Which Swift concept best matches this task? Represent absence of a value with `Int?`, and unwrap safely using `if let`, `guard let` or `??`.",
        "options": [
          "Functions",
          "Optionals",
          "Control flow",
          "Structs and classes"
        ],
        "answer": 1,
        "explain": "Optionals: Represent absence of a value with `Int?`, and unwrap safely using `if let`, `guard let` or `??`."
      },
      {
        "q": "Which Swift concept best matches this task? Compare value-type `struct` with reference-type `class`, and know when each is copied vs shared.",
        "options": [
          "Enums",
          "Protocols",
          "Structs and classes",
          "Extensions"
        ],
        "answer": 2,
        "explain": "Structs and classes: Compare value-type `struct` with reference-type `class`, and know when each is copied vs shared."
      },
      {
        "q": "Which Swift concept best matches this task? Declare a `protocol` describing required methods/properties and conform to it from structs or classes.",
        "options": [
          "Extensions",
          "Generics",
          "Collections",
          "Protocols"
        ],
        "answer": 3,
        "explain": "Protocols: Declare a `protocol` describing required methods/properties and conform to it from structs or classes."
      },
      {
        "q": "Which Swift concept best matches this task? Use `Array`, `Dictionary` and `Set`, and transform them with `map`/`filter`/`reduce`.",
        "options": [
          "Collections",
          "Codable and JSON",
          "Error handling",
          "Closures"
        ],
        "answer": 0,
        "explain": "Collections: Use `Array`, `Dictionary` and `Set`, and transform them with `map`/`filter`/`reduce`."
      },
      {
        "q": "Which Swift concept best matches this task? Throw and catch errors using `throws`, `try`, and `do { } catch { }`.",
        "options": [
          "Closures",
          "Error handling",
          "Concurrency",
          "Views and modifiers"
        ],
        "answer": 1,
        "explain": "Error handling: Throw and catch errors using `throws`, `try`, and `do { } catch { }`."
      },
      {
        "q": "Which Swift concept best matches this task? Build UI with SwiftUI `View`s and chain modifiers like `.padding()` and `.foregroundColor()`.",
        "options": [
          "State and bindings",
          "Lists",
          "Views and modifiers",
          "Navigation"
        ],
        "answer": 2,
        "explain": "Views and modifiers: Build UI with SwiftUI `View`s and chain modifiers like `.padding()` and `.foregroundColor()`."
      },
      {
        "q": "Which Swift concept best matches this task? Render dynamic collections in SwiftUI with the `List` view and `ForEach`.",
        "options": [
          "Navigation",
          "Networking in SwiftUI",
          "Playgrounds",
          "Lists"
        ],
        "answer": 3,
        "explain": "Lists: Render dynamic collections in SwiftUI with the `List` view and `ForEach`."
      }
    ]
  },
  "react": {
    "labs": [
      {
        "title": "Toggle visibility",
        "level": "Starter",
        "scenario": "Build a component with a button that toggles showing/hiding a paragraph of text using `useState`.",
        "tasks": [
          "Review the React lessons relevant to this task and identify the required inputs and outputs.",
          "Build a component with a button that toggles showing/hiding a paragraph of text using `useState`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which React concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Build a component with a button that toggles showing/hiding a paragraph of text using `useState`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Store a boolean in state and render the text conditionally with `&&`."
      },
      {
        "title": "Filtered list",
        "level": "Core",
        "scenario": "Render a list of items with a text input that filters the list as the user types.",
        "tasks": [
          "Review the React lessons relevant to this task and identify the required inputs and outputs.",
          "Render a list of items with a text input that filters the list as the user types.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which React concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Render a list of items with a text input that filters the list as the user types.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Store the search term in state and use `.filter()` before mapping to `<li>`."
      },
      {
        "title": "Custom useLocalStorage hook",
        "level": "Challenge",
        "scenario": "Write a custom hook `useLocalStorage(key, initialValue)` that syncs state with `localStorage`.",
        "tasks": [
          "Review the React lessons relevant to this task and identify the required inputs and outputs.",
          "Write a custom hook `useLocalStorage(key, initialValue)` that syncs state with `localStorage`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which React concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Write a custom hook `useLocalStorage(key, initialValue)` that syncs state with `localStorage`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `useEffect` to write to `localStorage` whenever the state changes."
      }
    ],
    "quiz": [
      {
        "q": "Which React concept best matches this task? Understand the problems React solves versus manual DOM manipulation, including declarative rendering and reusable components.",
        "options": [
          "Why React",
          "JSX",
          "Components and props",
          "Rendering lists"
        ],
        "answer": 0,
        "explain": "Why React: Understand the problems React solves versus manual DOM manipulation, including declarative rendering and reusable components."
      },
      {
        "q": "Which React concept best matches this task? Create function components and pass data into them via `props`.",
        "options": [
          "Rendering lists",
          "Components and props",
          "Conditional rendering",
          "useState"
        ],
        "answer": 1,
        "explain": "Components and props: Create function components and pass data into them via `props`."
      },
      {
        "q": "Which React concept best matches this task? Manage local component state with the `useState` hook and trigger re-renders by calling its setter.",
        "options": [
          "Events",
          "useEffect",
          "useState",
          "Forms"
        ],
        "answer": 2,
        "explain": "useState: Manage local component state with the `useState` hook and trigger re-renders by calling its setter."
      },
      {
        "q": "Which React concept best matches this task? Run side effects after render with `useEffect`, controlling execution with a dependency array.",
        "options": [
          "Forms",
          "Lifting state up",
          "useRef",
          "useEffect"
        ],
        "answer": 3,
        "explain": "useEffect: Run side effects after render with `useEffect`, controlling execution with a dependency array."
      },
      {
        "q": "Which React concept best matches this task? Access DOM nodes or persist mutable values across renders without triggering re-renders using `useRef`.",
        "options": [
          "useRef",
          "useMemo and useCallback",
          "Custom hooks",
          "useContext"
        ],
        "answer": 0,
        "explain": "useRef: Access DOM nodes or persist mutable values across renders without triggering re-renders using `useRef`."
      },
      {
        "q": "Which React concept best matches this task? Extract reusable stateful logic into a custom hook function prefixed with `use`.",
        "options": [
          "useContext",
          "Custom hooks",
          "useReducer",
          "Routing"
        ],
        "answer": 1,
        "explain": "Custom hooks: Extract reusable stateful logic into a custom hook function prefixed with `use`."
      },
      {
        "q": "Which React concept best matches this task? Define client-side routes and navigation with `react-router-dom`'s `<Routes>`/`<Route>`.",
        "options": [
          "Data fetching",
          "Error boundaries",
          "Routing",
          "Performance"
        ],
        "answer": 2,
        "explain": "Routing: Define client-side routes and navigation with `react-router-dom`'s `<Routes>`/`<Route>`."
      },
      {
        "q": "Which React concept best matches this task? Catch rendering errors in a subtree using a class component with `componentDidCatch` or a library helper.",
        "options": [
          "Performance",
          "Testing components",
          "Why React",
          "Error boundaries"
        ],
        "answer": 3,
        "explain": "Error boundaries: Catch rendering errors in a subtree using a class component with `componentDidCatch` or a library helper."
      }
    ]
  },
  "nextjs": {
    "labs": [
      {
        "title": "Dynamic route",
        "level": "Starter",
        "scenario": "Create a route at `app/blog/[slug]/page.tsx` that reads `params.slug` and renders it.",
        "tasks": [
          "Review the Next.js lessons relevant to this task and identify the required inputs and outputs.",
          "Create a route at `app/blog/[slug]/page.tsx` that reads `params.slug` and renders it.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Next.js concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Create a route at `app/blog/[slug]/page.tsx` that reads `params.slug` and renders it.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "The folder name `[slug]` becomes a dynamic segment available in the page's props."
      },
      {
        "title": "Suspense fallback",
        "level": "Core",
        "scenario": "Wrap a component that fetches data in `<Suspense fallback={<p>Loading...</p>}>`.",
        "tasks": [
          "Review the Next.js lessons relevant to this task and identify the required inputs and outputs.",
          "Wrap a component that fetches data in `<Suspense fallback={<p>Loading...</p>}>`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Next.js concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Wrap a component that fetches data in `<Suspense fallback={<p>Loading...</p>}>`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Suspense requires the child to be an async Server Component or use a data-fetching library that supports it."
      },
      {
        "title": "Route handler",
        "level": "Challenge",
        "scenario": "Add `app/api/hello/route.ts` exporting a `GET` function that returns `Response.json({ message: 'hi' })`.",
        "tasks": [
          "Review the Next.js lessons relevant to this task and identify the required inputs and outputs.",
          "Add `app/api/hello/route.ts` exporting a `GET` function that returns `Response.json({ message: 'hi' })`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Next.js concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Add `app/api/hello/route.ts` exporting a `GET` function that returns `Response.json({ message: 'hi' })`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Route handlers export HTTP-method-named async functions."
      }
    ],
    "quiz": [
      {
        "q": "Which Next.js concept best matches this task? Scaffold a new app with `npx create-next-app@latest` and explore the generated `app/` directory structure.",
        "options": [
          "Project setup",
          "App router",
          "Pages and layouts",
          "Linking and navigation"
        ],
        "answer": 0,
        "explain": "Project setup: Scaffold a new app with `npx create-next-app@latest` and explore the generated `app/` directory structure."
      },
      {
        "q": "Which Next.js concept best matches this task? Create nested layouts with a shared `layout.tsx` that wraps child `page.tsx` routes and persists UI like navbars.",
        "options": [
          "Linking and navigation",
          "Pages and layouts",
          "Metadata",
          "Server vs client components"
        ],
        "answer": 1,
        "explain": "Pages and layouts: Create nested layouts with a shared `layout.tsx` that wraps child `page.tsx` routes and persists UI like navbars."
      },
      {
        "q": "Which Next.js concept best matches this task? Distinguish default Server Components from `'use client'` components and know when each is required.",
        "options": [
          "Static generation",
          "Streaming",
          "Server vs client components",
          "Caching"
        ],
        "answer": 2,
        "explain": "Server vs client components: Distinguish default Server Components from `'use client'` components and know when each is required."
      },
      {
        "q": "Which Next.js concept best matches this task? Wrap slow-loading UI in `<Suspense>` boundaries so Next.js can stream HTML to the browser as data resolves.",
        "options": [
          "Caching",
          "Loading states",
          "Fetching in server components",
          "Streaming"
        ],
        "answer": 3,
        "explain": "Streaming: Wrap slow-loading UI in `<Suspense>` boundaries so Next.js can stream HTML to the browser as data resolves."
      },
      {
        "q": "Which Next.js concept best matches this task? Call `fetch()` or a database client directly inside an `async` Server Component without extra state management.",
        "options": [
          "Fetching in server components",
          "Route handlers",
          "Server actions",
          "Forms"
        ],
        "answer": 0,
        "explain": "Fetching in server components: Call `fetch()` or a database client directly inside an `async` Server Component without extra state management."
      },
      {
        "q": "Which Next.js concept best matches this task? Mark a function `'use server'` and call it directly from a form's `action` prop to mutate data without a separate API call.",
        "options": [
          "Forms",
          "Server actions",
          "Validation",
          "Images and fonts"
        ],
        "answer": 1,
        "explain": "Server actions: Mark a function `'use server'` and call it directly from a form's `action` prop to mutate data without a separate API call."
      },
      {
        "q": "Which Next.js concept best matches this task? Use `next/image` for automatic image optimization and `next/font` to self-host and load fonts without layout shift.",
        "options": [
          "SEO",
          "Middleware",
          "Images and fonts",
          "Auth patterns"
        ],
        "answer": 2,
        "explain": "Images and fonts: Use `next/image` for automatic image optimization and `next/font` to self-host and load fonts without layout shift."
      },
      {
        "q": "Which Next.js concept best matches this task? Write a `middleware.ts` file to intercept requests for redirects, auth checks, or rewriting paths before they hit a route.",
        "options": [
          "Auth patterns",
          "Deployment",
          "Project setup",
          "Middleware"
        ],
        "answer": 3,
        "explain": "Middleware: Write a `middleware.ts` file to intercept requests for redirects, auth checks, or rewriting paths before they hit a route."
      }
    ]
  },
  "vue": {
    "labs": [
      {
        "title": "Counter with ref",
        "level": "Starter",
        "scenario": "Create a component with a `count` ref and a button that increments it via `@click`.",
        "tasks": [
          "Review the Vue lessons relevant to this task and identify the required inputs and outputs.",
          "Create a component with a `count` ref and a button that increments it via `@click`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Vue concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Create a component with a `count` ref and a button that increments it via `@click`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Remember to access and mutate the value with `count.value++` inside `<script setup>`."
      },
      {
        "title": "List rendering",
        "level": "Core",
        "scenario": "Render a list of items with `v-for` and give each `<li>` a `:key` bound to the item's id.",
        "tasks": [
          "Review the Vue lessons relevant to this task and identify the required inputs and outputs.",
          "Render a list of items with `v-for` and give each `<li>` a `:key` bound to the item's id.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Vue concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Render a list of items with `v-for` and give each `<li>` a `:key` bound to the item's id.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "`v-for=\"item in items\" :key=\"item.id\"` is the standard pattern."
      },
      {
        "title": "Custom event",
        "level": "Challenge",
        "scenario": "Build a child component that emits an `update` event with a payload when a button is clicked.",
        "tasks": [
          "Review the Vue lessons relevant to this task and identify the required inputs and outputs.",
          "Build a child component that emits an `update` event with a payload when a button is clicked.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Vue concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Build a child component that emits an `update` event with a payload when a button is clicked.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `defineEmits(['update'])` then call `emit('update', payload)`."
      }
    ],
    "quiz": [
      {
        "q": "Which Vue concept best matches this task? Scaffold a project with `npm create vue@latest`, which uses Vite for fast dev-server startup and HMR.",
        "options": [
          "Setup with Vite",
          "Template syntax",
          "Reactivity",
          "Directives"
        ],
        "answer": 0,
        "explain": "Setup with Vite: Scaffold a project with `npm create vue@latest`, which uses Vite for fast dev-server startup and HMR."
      },
      {
        "q": "Which Vue concept best matches this task? Create reactive state with `ref()` and `reactive()` from the Composition API and understand `.value` unwrapping.",
        "options": [
          "Directives",
          "Reactivity",
          "Events",
          "Props and emits"
        ],
        "answer": 1,
        "explain": "Reactivity: Create reactive state with `ref()` and `reactive()` from the Composition API and understand `.value` unwrapping."
      },
      {
        "q": "Which Vue concept best matches this task? Declare component inputs with `defineProps()` and communicate upward using `defineEmits()`.",
        "options": [
          "Slots",
          "Lifecycle",
          "Props and emits",
          "Composition API"
        ],
        "answer": 2,
        "explain": "Props and emits: Declare component inputs with `defineProps()` and communicate upward using `defineEmits()`."
      },
      {
        "q": "Which Vue concept best matches this task? Hook into component lifecycle with `onMounted`, `onUnmounted`, and `onUpdated` inside `<script setup>`.",
        "options": [
          "Composition API",
          "Composables",
          "Vue Router",
          "Lifecycle"
        ],
        "answer": 3,
        "explain": "Lifecycle: Hook into component lifecycle with `onMounted`, `onUnmounted`, and `onUpdated` inside `<script setup>`."
      },
      {
        "q": "Which Vue concept best matches this task? Configure routes with `createRouter()` and `createWebHistory()`, and navigate using `<RouterLink>` and `useRouter()`.",
        "options": [
          "Vue Router",
          "Pinia state",
          "Forms",
          "Async data"
        ],
        "answer": 0,
        "explain": "Vue Router: Configure routes with `createRouter()` and `createWebHistory()`, and navigate using `<RouterLink>` and `useRouter()`."
      },
      {
        "q": "Which Vue concept best matches this task? Bind form inputs with `v-model` for two-way data binding, including on custom components.",
        "options": [
          "Async data",
          "Forms",
          "Transitions",
          "Testing"
        ],
        "answer": 1,
        "explain": "Forms: Bind form inputs with `v-model` for two-way data binding, including on custom components."
      },
      {
        "q": "Which Vue concept best matches this task? Write component tests with Vitest and `@vue/test-utils`, mounting components and asserting rendered output.",
        "options": [
          "Performance",
          "TypeScript with Vue",
          "Testing",
          "SSR intro"
        ],
        "answer": 2,
        "explain": "Testing: Write component tests with Vitest and `@vue/test-utils`, mounting components and asserting rendered output."
      },
      {
        "q": "Which Vue concept best matches this task? Type props and emits with `defineProps<Props>()` generics and enable strict checking via `vue-tsc`.",
        "options": [
          "SSR intro",
          "Deployment",
          "Setup with Vite",
          "TypeScript with Vue"
        ],
        "answer": 3,
        "explain": "TypeScript with Vue: Type props and emits with `defineProps<Props>()` generics and enable strict checking via `vue-tsc`."
      }
    ]
  },
  "angular": {
    "labs": [
      {
        "title": "Property binding",
        "level": "Starter",
        "scenario": "Bind an `<img>` element's `[src]` to a component property called `imageUrl`.",
        "tasks": [
          "Review the Angular lessons relevant to this task and identify the required inputs and outputs.",
          "Bind an `<img>` element's `[src]` to a component property called `imageUrl`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Angular concepts your solution uses and why."
        ],
        "language": "typescript",
        "successCriteria": [
          "Your solution satisfies this brief: Bind an `<img>` element's `[src]` to a component property called `imageUrl`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Square brackets denote property binding: `[src]=\"imageUrl\"`."
      },
      {
        "title": "Service injection",
        "level": "Core",
        "scenario": "Create a `LoggerService` and inject it into a component to log a message in `ngOnInit`.",
        "tasks": [
          "Review the Angular lessons relevant to this task and identify the required inputs and outputs.",
          "Create a `LoggerService` and inject it into a component to log a message in `ngOnInit`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Angular concepts your solution uses and why."
        ],
        "language": "typescript",
        "successCriteria": [
          "Your solution satisfies this brief: Create a `LoggerService` and inject it into a component to log a message in `ngOnInit`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Add the service to the constructor parameters: `constructor(private logger: LoggerService) {}`."
      },
      {
        "title": "Reactive form",
        "level": "Challenge",
        "scenario": "Build a `FormGroup` with `name` and `email` controls, and disable the submit button when the form is invalid.",
        "tasks": [
          "Review the Angular lessons relevant to this task and identify the required inputs and outputs.",
          "Build a `FormGroup` with `name` and `email` controls, and disable the submit button when the form is invalid.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Angular concepts your solution uses and why."
        ],
        "language": "typescript",
        "successCriteria": [
          "Your solution satisfies this brief: Build a `FormGroup` with `name` and `email` controls, and disable the submit button when the form is invalid.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `[disabled]=\"form.invalid\"` on the submit button."
      }
    ],
    "quiz": [
      {
        "q": "Which Angular concept best matches this task? Generate a new project with `ng new` and understand the workspace layout produced by the Angular CLI.",
        "options": [
          "CLI and workspace",
          "Components",
          "Templates",
          "Data binding"
        ],
        "answer": 0,
        "explain": "CLI and workspace: Generate a new project with `ng new` and understand the workspace layout produced by the Angular CLI."
      },
      {
        "q": "Which Angular concept best matches this task? Write Angular templates using interpolation `{{ }}` and structural directives like `*ngIf` and `*ngFor`.",
        "options": [
          "Data binding",
          "Templates",
          "Directives",
          "Services"
        ],
        "answer": 1,
        "explain": "Templates: Write Angular templates using interpolation `{{ }}` and structural directives like `*ngIf` and `*ngFor`."
      },
      {
        "q": "Which Angular concept best matches this task? Create an injectable service with `@Injectable({ providedIn: 'root' })` to share logic across components.",
        "options": [
          "Dependency injection",
          "HttpClient",
          "Services",
          "Interceptors"
        ],
        "answer": 2,
        "explain": "Services: Create an injectable service with `@Injectable({ providedIn: 'root' })` to share logic across components."
      },
      {
        "q": "Which Angular concept best matches this task? Use `HttpClient.get()` from `@angular/common/http` to fetch data and subscribe to the returned Observable.",
        "options": [
          "Interceptors",
          "Signals",
          "Observables",
          "HttpClient"
        ],
        "answer": 3,
        "explain": "HttpClient: Use `HttpClient.get()` from `@angular/common/http` to fetch data and subscribe to the returned Observable."
      },
      {
        "q": "Which Angular concept best matches this task? Understand the Observable contract and use `.subscribe()`, `.pipe()`, and unsubscription patterns.",
        "options": [
          "Observables",
          "RxJS operators",
          "Forms",
          "Validation"
        ],
        "answer": 0,
        "explain": "Observables: Understand the Observable contract and use `.subscribe()`, `.pipe()`, and unsubscription patterns."
      },
      {
        "q": "Which Angular concept best matches this task? Build forms with `ReactiveFormsModule` using `FormGroup` and `FormControl` for typed, testable forms.",
        "options": [
          "Validation",
          "Forms",
          "State patterns",
          "Routing and guards"
        ],
        "answer": 1,
        "explain": "Forms: Build forms with `ReactiveFormsModule` using `FormGroup` and `FormControl` for typed, testable forms."
      },
      {
        "q": "Which Angular concept best matches this task? Configure routes with `RouterModule.forRoot()` and protect routes using a `CanActivate` guard.",
        "options": [
          "Lazy loading",
          "Testing",
          "Routing and guards",
          "Performance"
        ],
        "answer": 2,
        "explain": "Routing and guards: Configure routes with `RouterModule.forRoot()` and protect routes using a `CanActivate` guard."
      },
      {
        "q": "Which Angular concept best matches this task? Write unit tests with Jasmine/Karma using `TestBed.configureTestingModule` to instantiate components.",
        "options": [
          "Performance",
          "Build and deploy",
          "CLI and workspace",
          "Testing"
        ],
        "answer": 3,
        "explain": "Testing: Write unit tests with Jasmine/Karma using `TestBed.configureTestingModule` to instantiate components."
      }
    ]
  },
  "tailwind": {
    "labs": [
      {
        "title": "Card layout",
        "level": "Starter",
        "scenario": "Build a card with `p-6`, `rounded-lg`, `shadow-md`, and a `bg-white` background.",
        "tasks": [
          "Review the Tailwind CSS lessons relevant to this task and identify the required inputs and outputs.",
          "Build a card with `p-6`, `rounded-lg`, `shadow-md`, and a `bg-white` background.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Tailwind CSS concepts your solution uses and why."
        ],
        "language": "html",
        "successCriteria": [
          "Your solution satisfies this brief: Build a card with `p-6`, `rounded-lg`, `shadow-md`, and a `bg-white` background.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Combine spacing, border-radius, and shadow utilities on a single `<div>`."
      },
      {
        "title": "Responsive nav",
        "level": "Core",
        "scenario": "Make a navbar that stacks vertically on mobile with `flex-col` and switches to `md:flex-row`.",
        "tasks": [
          "Review the Tailwind CSS lessons relevant to this task and identify the required inputs and outputs.",
          "Make a navbar that stacks vertically on mobile with `flex-col` and switches to `md:flex-row`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Tailwind CSS concepts your solution uses and why."
        ],
        "language": "html",
        "successCriteria": [
          "Your solution satisfies this brief: Make a navbar that stacks vertically on mobile with `flex-col` and switches to `md:flex-row`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Apply the mobile-first class first, then prefix the desktop override with `md:`."
      },
      {
        "title": "Dark mode toggle",
        "level": "Challenge",
        "scenario": "Style a component to use `bg-white dark:bg-gray-800` and `text-black dark:text-white`.",
        "tasks": [
          "Review the Tailwind CSS lessons relevant to this task and identify the required inputs and outputs.",
          "Style a component to use `bg-white dark:bg-gray-800` and `text-black dark:text-white`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Tailwind CSS concepts your solution uses and why."
        ],
        "language": "html",
        "successCriteria": [
          "Your solution satisfies this brief: Style a component to use `bg-white dark:bg-gray-800` and `text-black dark:text-white`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Ensure `darkMode: 'class'` is set and toggle a `dark` class on `<html>`."
      }
    ],
    "quiz": [
      {
        "q": "Which Tailwind CSS concept best matches this task? Understand how composing utility classes like `flex`, `p-4`, and `text-lg` replaces writing bespoke CSS rules.",
        "options": [
          "Why utility-first",
          "Installation",
          "Core utilities",
          "Spacing and sizing"
        ],
        "answer": 0,
        "explain": "Why utility-first: Understand how composing utility classes like `flex`, `p-4`, and `text-lg` replaces writing bespoke CSS rules."
      },
      {
        "q": "Which Tailwind CSS concept best matches this task? Apply common utilities for text, background, and border, such as `text-red-500` and `bg-gray-100`.",
        "options": [
          "Spacing and sizing",
          "Core utilities",
          "Colors",
          "Flex utilities"
        ],
        "answer": 1,
        "explain": "Core utilities: Apply common utilities for text, background, and border, such as `text-red-500` and `bg-gray-100`."
      },
      {
        "q": "Which Tailwind CSS concept best matches this task? Build flexible layouts with `flex`, `justify-between`, `items-center`, and `gap-4`.",
        "options": [
          "Grid utilities",
          "Responsive prefixes",
          "Flex utilities",
          "Positioning"
        ],
        "answer": 2,
        "explain": "Flex utilities: Build flexible layouts with `flex`, `justify-between`, `items-center`, and `gap-4`."
      },
      {
        "q": "Which Tailwind CSS concept best matches this task? Apply responsive variants like `md:flex-row` to change styles at breakpoints.",
        "options": [
          "Positioning",
          "Container queries",
          "Theme configuration",
          "Responsive prefixes"
        ],
        "answer": 3,
        "explain": "Responsive prefixes: Apply responsive variants like `md:flex-row` to change styles at breakpoints."
      },
      {
        "q": "Which Tailwind CSS concept best matches this task? Extend `theme.extend` in `tailwind.config.js` to add custom colors, fonts, and spacing values.",
        "options": [
          "Theme configuration",
          "Design tokens",
          "Dark mode",
          "Typography plugin"
        ],
        "answer": 0,
        "explain": "Theme configuration: Extend `theme.extend` in `tailwind.config.js` to add custom colors, fonts, and spacing values."
      },
      {
        "q": "Which Tailwind CSS concept best matches this task? Enable `darkMode: 'class'` and use `dark:` variants like `dark:bg-gray-900`.",
        "options": [
          "Typography plugin",
          "Dark mode",
          "Custom utilities",
          "Component patterns"
        ],
        "answer": 1,
        "explain": "Dark mode: Enable `darkMode: 'class'` and use `dark:` variants like `dark:bg-gray-900`."
      },
      {
        "q": "Which Tailwind CSS concept best matches this task? Extract repeated utility combinations into reusable components or use `@apply` in a CSS file sparingly.",
        "options": [
          "Animations",
          "Forms",
          "Component patterns",
          "Accessibility"
        ],
        "answer": 2,
        "explain": "Component patterns: Extract repeated utility combinations into reusable components or use `@apply` in a CSS file sparingly."
      },
      {
        "q": "Which Tailwind CSS concept best matches this task? Install `@tailwindcss/forms` to get consistent baseline styling for form elements.",
        "options": [
          "Accessibility",
          "Optimizing output",
          "Why utility-first",
          "Forms"
        ],
        "answer": 3,
        "explain": "Forms: Install `@tailwindcss/forms` to get consistent baseline styling for form elements."
      }
    ]
  },
  "nodejs": {
    "labs": [
      {
        "title": "Basic HTTP server",
        "level": "Starter",
        "scenario": "Create a server with the `http` module that responds with 'Hello World' on `/`.",
        "tasks": [
          "Review the Node.js lessons relevant to this task and identify the required inputs and outputs.",
          "Create a server with the `http` module that responds with 'Hello World' on `/`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Node.js concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Create a server with the `http` module that responds with 'Hello World' on `/`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "`http.createServer((req, res) => res.end('Hello World')).listen(3000)`."
      },
      {
        "title": "Express route params",
        "level": "Core",
        "scenario": "Add an Express route `/users/:id` that returns the id as JSON.",
        "tasks": [
          "Review the Node.js lessons relevant to this task and identify the required inputs and outputs.",
          "Add an Express route `/users/:id` that returns the id as JSON.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Node.js concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Add an Express route `/users/:id` that returns the id as JSON.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Access it with `req.params.id` and respond with `res.json({ id })`."
      },
      {
        "title": "Custom middleware",
        "level": "Challenge",
        "scenario": "Write a middleware function that logs the request method and URL, then calls `next()`.",
        "tasks": [
          "Review the Node.js lessons relevant to this task and identify the required inputs and outputs.",
          "Write a middleware function that logs the request method and URL, then calls `next()`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Node.js concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Write a middleware function that logs the request method and URL, then calls `next()`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Register it with `app.use((req, res, next) => {...})` before your routes."
      }
    ],
    "quiz": [
      {
        "q": "Which Node.js concept best matches this task? Understand how Node's single-threaded event loop handles I/O with callbacks, promises, and `libuv`.",
        "options": [
          "Runtime and event loop",
          "Modules",
          "npm",
          "File system"
        ],
        "answer": 0,
        "explain": "Runtime and event loop: Understand how Node's single-threaded event loop handles I/O with callbacks, promises, and `libuv`."
      },
      {
        "q": "Which Node.js concept best matches this task? Initialize a project with `npm init`, install packages with `npm install`, and manage versions via `package.json`.",
        "options": [
          "File system",
          "npm",
          "Environment variables",
          "http module"
        ],
        "answer": 1,
        "explain": "npm: Initialize a project with `npm init`, install packages with `npm install`, and manage versions via `package.json`."
      },
      {
        "q": "Which Node.js concept best matches this task? Create a raw server with `http.createServer((req, res) => {...})` before introducing a framework.",
        "options": [
          "Express routing",
          "Middleware",
          "http module",
          "REST design"
        ],
        "answer": 2,
        "explain": "http module: Create a raw server with `http.createServer((req, res) => {...})` before introducing a framework."
      },
      {
        "q": "Which Node.js concept best matches this task? Write and use Express middleware functions `(req, res, next)` for logging, parsing, and auth checks.",
        "options": [
          "REST design",
          "Error handling",
          "Connecting a database",
          "Middleware"
        ],
        "answer": 3,
        "explain": "Middleware: Write and use Express middleware functions `(req, res, next)` for logging, parsing, and auth checks."
      },
      {
        "q": "Which Node.js concept best matches this task? Connect to a database like PostgreSQL or MongoDB using a driver or ORM such as `pg` or `mongoose`.",
        "options": [
          "Connecting a database",
          "Validation",
          "Sessions and JWT",
          "File uploads"
        ],
        "answer": 0,
        "explain": "Connecting a database: Connect to a database like PostgreSQL or MongoDB using a driver or ORM such as `pg` or `mongoose`."
      },
      {
        "q": "Which Node.js concept best matches this task? Implement stateless auth by signing and verifying JSON Web Tokens with the `jsonwebtoken` package.",
        "options": [
          "File uploads",
          "Sessions and JWT",
          "Logging",
          "Testing"
        ],
        "answer": 1,
        "explain": "Sessions and JWT: Implement stateless auth by signing and verifying JSON Web Tokens with the `jsonwebtoken` package."
      },
      {
        "q": "Which Node.js concept best matches this task? Write API tests with `jest` or `vitest` combined with `supertest` to hit Express routes directly.",
        "options": [
          "Streams",
          "Performance",
          "Testing",
          "Security headers"
        ],
        "answer": 2,
        "explain": "Testing: Write API tests with `jest` or `vitest` combined with `supertest` to hit Express routes directly."
      },
      {
        "q": "Which Node.js concept best matches this task? Profile and optimize with clustering (`cluster` module) or worker threads for CPU-bound work.",
        "options": [
          "Security headers",
          "Deployment",
          "Runtime and event loop",
          "Performance"
        ],
        "answer": 3,
        "explain": "Performance: Profile and optimize with clustering (`cluster` module) or worker threads for CPU-bound work."
      }
    ]
  },
  "django": {
    "labs": [
      {
        "title": "Model and migration",
        "level": "Starter",
        "scenario": "Define a `Post` model with `title` and `body` fields, then create and apply its migration.",
        "tasks": [
          "Review the Django lessons relevant to this task and identify the required inputs and outputs.",
          "Define a `Post` model with `title` and `body` fields, then create and apply its migration.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Django concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Define a `Post` model with `title` and `body` fields, then create and apply its migration.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Run `makemigrations` followed by `migrate` after defining the model."
      },
      {
        "title": "Simple view",
        "level": "Core",
        "scenario": "Write a view function that returns a list of all `Post` objects rendered in a template.",
        "tasks": [
          "Review the Django lessons relevant to this task and identify the required inputs and outputs.",
          "Write a view function that returns a list of all `Post` objects rendered in a template.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Django concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Write a view function that returns a list of all `Post` objects rendered in a template.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `Post.objects.all()` and pass it to `render(request, 'template.html', {'posts': posts})`."
      },
      {
        "title": "ModelForm",
        "level": "Challenge",
        "scenario": "Create a `PostForm` using `forms.ModelForm` and use it in a view to create new posts.",
        "tasks": [
          "Review the Django lessons relevant to this task and identify the required inputs and outputs.",
          "Create a `PostForm` using `forms.ModelForm` and use it in a view to create new posts.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Django concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Create a `PostForm` using `forms.ModelForm` and use it in a view to create new posts.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Set `class Meta: model = Post; fields = ['title', 'body']`."
      }
    ],
    "quiz": [
      {
        "q": "Which Django concept best matches this task? Create a project with `django-admin startproject` and add feature apps with `python manage.py startapp`.",
        "options": [
          "Project and apps",
          "URLs and views",
          "Templates",
          "Static files"
        ],
        "answer": 0,
        "explain": "Project and apps: Create a project with `django-admin startproject` and add feature apps with `python manage.py startapp`."
      },
      {
        "q": "Which Django concept best matches this task? Render HTML with Django's template language using `{{ variable }}` and `{% for %}` tags via `render()`.",
        "options": [
          "Static files",
          "Templates",
          "Settings",
          "ORM basics"
        ],
        "answer": 1,
        "explain": "Templates: Render HTML with Django's template language using `{{ variable }}` and `{% for %}` tags via `render()`."
      },
      {
        "q": "Which Django concept best matches this task? Define models as Python classes subclassing `models.Model` with fields like `CharField` and `ForeignKey`.",
        "options": [
          "Migrations",
          "Relationships",
          "ORM basics",
          "Querysets"
        ],
        "answer": 2,
        "explain": "ORM basics: Define models as Python classes subclassing `models.Model` with fields like `CharField` and `ForeignKey`."
      },
      {
        "q": "Which Django concept best matches this task? Model one-to-many and many-to-many relations using `ForeignKey` and `ManyToManyField`.",
        "options": [
          "Querysets",
          "Admin site",
          "Forms",
          "Relationships"
        ],
        "answer": 3,
        "explain": "Relationships: Model one-to-many and many-to-many relations using `ForeignKey` and `ManyToManyField`."
      },
      {
        "q": "Which Django concept best matches this task? Build forms with `forms.Form` or `forms.ModelForm` to validate and render input fields automatically.",
        "options": [
          "Forms",
          "Validation",
          "User model",
          "Login and permissions"
        ],
        "answer": 0,
        "explain": "Forms: Build forms with `forms.Form` or `forms.ModelForm` to validate and render input fields automatically."
      },
      {
        "q": "Which Django concept best matches this task? Use Django's built-in `User` model or extend it with a custom user model for authentication.",
        "options": [
          "Login and permissions",
          "User model",
          "Messages",
          "Django REST Framework intro"
        ],
        "answer": 1,
        "explain": "User model: Use Django's built-in `User` model or extend it with a custom user model for authentication."
      },
      {
        "q": "Which Django concept best matches this task? Add DRF to expose model data as JSON APIs using `serializers.ModelSerializer` and `ViewSet`.",
        "options": [
          "Testing",
          "Caching",
          "Django REST Framework intro",
          "Security checklist"
        ],
        "answer": 2,
        "explain": "Django REST Framework intro: Add DRF to expose model data as JSON APIs using `serializers.ModelSerializer` and `ViewSet`."
      },
      {
        "q": "Which Django concept best matches this task? Cache expensive views or querysets using Django's cache framework with `cache_page` or `cache.set/get`.",
        "options": [
          "Security checklist",
          "Deployment",
          "Project and apps",
          "Caching"
        ],
        "answer": 3,
        "explain": "Caching: Cache expensive views or querysets using Django's cache framework with `cache_page` or `cache.set/get`."
      }
    ]
  }
};

export default set2;
