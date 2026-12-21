import type { CourseAssessmentMap } from "@/data/courseLabTypes";

// Labs adapted from the course exercises; questions grounded in its curriculum.
const set1: CourseAssessmentMap = {
  "python": {
    "labs": [
      {
        "title": "Introduction to Python practice",
        "level": "Starter",
        "scenario": "Print exactly: Hello, CodeLearn!",
        "language": "python",
        "starter": "# Print the greeting on one line\nprint(\"...\")",
        "tasks": [
          "Print exactly: Hello, CodeLearn!",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: Hello, CodeLearn!",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "Variables & Data Types practice",
        "level": "Core",
        "scenario": "Create a variable `total` equal to 7 + 8 and print it.",
        "language": "python",
        "starter": "total = ...\nprint(total)",
        "tasks": [
          "Create a variable `total` equal to 7 + 8 and print it.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: 15",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "If/Else Conditionals practice",
        "level": "Challenge",
        "scenario": "Given `score = 75`, print 'Pass' if score >= 60, else 'Fail'.",
        "language": "python",
        "starter": "score = 75\n# write your if/else",
        "tasks": [
          "Given `score = 75`, print 'Pass' if score >= 60, else 'Fail'.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: Pass",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      }
    ],
    "quiz": [
      {
        "q": "Who created Python?",
        "options": [
          "Linus Torvalds",
          "Guido van Rossum",
          "Dennis Ritchie",
          "Bjarne Stroustrup"
        ],
        "answer": 1,
        "explain": "The correct choice is Guido van Rossum. Review the corresponding Python lesson and try a small example to check your understanding."
      },
      {
        "q": "Which symbol starts a single-line comment?",
        "options": [
          "//",
          "#",
          "--",
          "/*"
        ],
        "answer": 1,
        "explain": "The correct choice is #. Review the corresponding Python lesson and try a small example to check your understanding."
      },
      {
        "q": "What does `type(3.14)` return?",
        "options": [
          "int",
          "str",
          "float",
          "double"
        ],
        "answer": 2,
        "explain": "The correct choice is float. Review the corresponding Python lesson and try a small example to check your understanding."
      },
      {
        "q": "Which operator means 'equal to'?",
        "options": [
          "=",
          "==",
          "===",
          ":="
        ],
        "answer": 1,
        "explain": "The correct choice is ==. Review the corresponding Python lesson and try a small example to check your understanding."
      },
      {
        "q": "Which loop runs while a condition is true?",
        "options": [
          "for",
          "while",
          "foreach",
          "do"
        ],
        "answer": 1,
        "explain": "The correct choice is while. Review the corresponding Python lesson and try a small example to check your understanding."
      },
      {
        "q": "Best for iterating a list:",
        "options": [
          "while",
          "for",
          "if",
          "switch"
        ],
        "answer": 1,
        "explain": "The correct choice is for. Review the corresponding Python lesson and try a small example to check your understanding."
      },
      {
        "q": "How does a function send a value back?",
        "options": [
          "yield",
          "return",
          "send",
          "give"
        ],
        "answer": 1,
        "explain": "The correct choice is return. Review the corresponding Python lesson and try a small example to check your understanding."
      },
      {
        "q": "Constructor method in Python:",
        "options": [
          "__new__",
          "__init__",
          "constructor",
          "create"
        ],
        "answer": 1,
        "explain": "The correct choice is __init__. Review the corresponding Python lesson and try a small example to check your understanding."
      }
    ]
  },
  "c": {
    "labs": [
      {
        "title": "Introduction to C practice",
        "level": "Starter",
        "scenario": "Print 'Hello, C!' from main().",
        "language": "c",
        "starter": "#include <stdio.h>\nint main() {\n    // your code\n    return 0;\n}",
        "tasks": [
          "Print 'Hello, C!' from main().",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: Hello, C!",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "Pointers practice",
        "level": "Core",
        "scenario": "Create int x=10, pointer p to x, then print *p.",
        "language": "c",
        "starter": "#include <stdio.h>\nint main() {\n    int x = 10;\n    // declare p and print *p\n    return 0;\n}",
        "tasks": [
          "Create int x=10, pointer p to x, then print *p.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: 10",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "Arrays & Strings practice",
        "level": "Challenge",
        "scenario": "Sum the array {1,2,3,4,5} and print the result.",
        "language": "c",
        "starter": "#include <stdio.h>\nint main() {\n    int a[5] = {1,2,3,4,5};\n    // sum and print\n    return 0;\n}",
        "tasks": [
          "Sum the array {1,2,3,4,5} and print the result.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: 15",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      }
    ],
    "quiz": [
      {
        "q": "Entry point of a C program:",
        "options": [
          "start()",
          "main()",
          "begin()",
          "init()"
        ],
        "answer": 1,
        "explain": "The correct choice is main(). Review the corresponding C lesson and try a small example to check your understanding."
      },
      {
        "q": "Which header gives you printf?",
        "options": [
          "<stdlib.h>",
          "<stdio.h>",
          "<string.h>",
          "<conio.h>"
        ],
        "answer": 1,
        "explain": "The correct choice is <stdio.h>. Review the corresponding C lesson and try a small example to check your understanding."
      },
      {
        "q": "& operator returns:",
        "options": [
          "A value",
          "An address",
          "A pointer type",
          "Nothing"
        ],
        "answer": 1,
        "explain": "The correct choice is An address. Review the corresponding C lesson and try a small example to check your understanding."
      },
      {
        "q": "Pointer to int is written:",
        "options": [
          "int p*",
          "*int p",
          "int *p",
          "ptr<int> p"
        ],
        "answer": 2,
        "explain": "The correct choice is int *p. Review the corresponding C lesson and try a small example to check your understanding."
      },
      {
        "q": "Strings in C end with:",
        "options": [
          "\\n",
          "\\0",
          "EOF",
          "space"
        ],
        "answer": 1,
        "explain": "The correct choice is \\0. Review the corresponding C lesson and try a small example to check your understanding."
      },
      {
        "q": "Functions must declare:",
        "options": [
          "Return type",
          "Class",
          "Namespace",
          "Module"
        ],
        "answer": 0,
        "explain": "The correct choice is Return type. Review the corresponding C lesson and try a small example to check your understanding."
      },
      {
        "q": "Recursive function calls:",
        "options": [
          "main()",
          "Itself",
          "exit()",
          "return 0"
        ],
        "answer": 1,
        "explain": "The correct choice is Itself. Review the corresponding C lesson and try a small example to check your understanding."
      },
      {
        "q": "Pointer-to-struct uses:",
        "options": [
          ".",
          "->",
          "::",
          "*"
        ],
        "answer": 1,
        "explain": "The correct choice is ->. Review the corresponding C lesson and try a small example to check your understanding."
      }
    ]
  },
  "cpp": {
    "labs": [
      {
        "title": "Introduction to C++ practice",
        "level": "Starter",
        "scenario": "Print 'Hello, C++!' using cout.",
        "language": "cpp",
        "starter": "#include <iostream>\nusing namespace std;\nint main(){ /* your code */ return 0; }",
        "tasks": [
          "Print 'Hello, C++!' using cout.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: Hello, C++!",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "Classes & Objects practice",
        "level": "Core",
        "scenario": "Define class Counter with int n=0 and inc() that ++n. Show n after 3 inc().",
        "language": "cpp",
        "starter": "#include <iostream>\nusing namespace std;\n// class Counter\nint main(){ return 0; }",
        "tasks": [
          "Define class Counter with int n=0 and inc() that ++n. Show n after 3 inc().",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: 3",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "Inheritance & Polymorphism practice",
        "level": "Challenge",
        "scenario": "Base Animal with virtual sound(). Derived Dog overrides to print 'Woof'.",
        "language": "cpp",
        "starter": "#include <iostream>\nusing namespace std;\n// classes\nint main(){ return 0; }",
        "tasks": [
          "Base Animal with virtual sound(). Derived Dog overrides to print 'Woof'.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: Woof",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      }
    ],
    "quiz": [
      {
        "q": "Output stream object:",
        "options": [
          "printf",
          "cout",
          "console",
          "log"
        ],
        "answer": 1,
        "explain": "The correct choice is cout. Review the corresponding C++ lesson and try a small example to check your understanding."
      },
      {
        "q": "Insertion operator:",
        "options": [
          ">>",
          "<<",
          "->",
          "::"
        ],
        "answer": 1,
        "explain": "The correct choice is <<. Review the corresponding C++ lesson and try a small example to check your understanding."
      },
      {
        "q": "Default access in `class` is:",
        "options": [
          "public",
          "private",
          "protected",
          "internal"
        ],
        "answer": 1,
        "explain": "The correct choice is private. Review the corresponding C++ lesson and try a small example to check your understanding."
      },
      {
        "q": "Constructor name equals:",
        "options": [
          "init",
          "Class name",
          "create",
          "new"
        ],
        "answer": 1,
        "explain": "The correct choice is Class name. Review the corresponding C++ lesson and try a small example to check your understanding."
      },
      {
        "q": "Runtime polymorphism needs:",
        "options": [
          "static",
          "virtual",
          "const",
          "inline"
        ],
        "answer": 1,
        "explain": "The correct choice is virtual. Review the corresponding C++ lesson and try a small example to check your understanding."
      },
      {
        "q": "Pure virtual is:",
        "options": [
          "= 0",
          "= null",
          "= delete",
          "= default"
        ],
        "answer": 0,
        "explain": "The correct choice is = 0. Review the corresponding C++ lesson and try a small example to check your understanding."
      },
      {
        "q": "Dynamic array container:",
        "options": [
          "array",
          "vector",
          "list",
          "deque"
        ],
        "answer": 1,
        "explain": "The correct choice is vector. Review the corresponding C++ lesson and try a small example to check your understanding."
      },
      {
        "q": "Key-value container:",
        "options": [
          "set",
          "map",
          "list",
          "vector"
        ],
        "answer": 1,
        "explain": "The correct choice is map. Review the corresponding C++ lesson and try a small example to check your understanding."
      }
    ]
  },
  "html": {
    "labs": [
      {
        "title": "Introduction to HTML practice",
        "level": "Starter",
        "scenario": "Make an h1 saying 'My Page' and a p with anything.",
        "language": "html",
        "starter": "<!DOCTYPE html>\n<html><body>\n  <!-- your code -->\n</body></html>",
        "tasks": [
          "Make an h1 saying 'My Page' and a p with anything.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: My Page",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "Common HTML Elements practice",
        "level": "Core",
        "scenario": "Add an unordered list with 3 items: HTML, CSS, JS.",
        "language": "html",
        "starter": "<!DOCTYPE html><html><body>\n  <!-- list here -->\n</body></html>",
        "tasks": [
          "Add an unordered list with 3 items: HTML, CSS, JS.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: HTML",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "HTML Forms practice",
        "level": "Challenge",
        "scenario": "Build a form with a text input named 'email' (type email) and a submit button.",
        "language": "html",
        "starter": "<form>\n  <!-- inputs here -->\n</form>",
        "tasks": [
          "Build a form with a text input named 'email' (type email) and a submit button.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: email",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      }
    ],
    "quiz": [
      {
        "q": "HTML stands for:",
        "options": [
          "Hyper Trainer Marking Language",
          "HyperText Markup Language",
          "Home Tool Markup Language",
          "Hyper Tool Multi Language"
        ],
        "answer": 1,
        "explain": "The correct choice is HyperText Markup Language. Review the corresponding HTML lesson and try a small example to check your understanding."
      },
      {
        "q": "Largest heading:",
        "options": [
          "<h6>",
          "<head>",
          "<h1>",
          "<heading>"
        ],
        "answer": 2,
        "explain": "The correct choice is <h1>. Review the corresponding HTML lesson and try a small example to check your understanding."
      },
      {
        "q": "Tag for hyperlink:",
        "options": [
          "<link>",
          "<a>",
          "<href>",
          "<url>"
        ],
        "answer": 1,
        "explain": "The correct choice is <a>. Review the corresponding HTML lesson and try a small example to check your understanding."
      },
      {
        "q": "Bold semantic emphasis:",
        "options": [
          "<b>",
          "<bold>",
          "<strong>",
          "<em>"
        ],
        "answer": 2,
        "explain": "The correct choice is <strong>. Review the corresponding HTML lesson and try a small example to check your understanding."
      },
      {
        "q": "Multi-line input tag:",
        "options": [
          "<input multi>",
          "<textarea>",
          "<longtext>",
          "<text>"
        ],
        "answer": 1,
        "explain": "The correct choice is <textarea>. Review the corresponding HTML lesson and try a small example to check your understanding."
      },
      {
        "q": "Dropdown tag:",
        "options": [
          "<dropdown>",
          "<select>",
          "<option>",
          "<list>"
        ],
        "answer": 1,
        "explain": "The correct choice is <select>. Review the corresponding HTML lesson and try a small example to check your understanding."
      },
      {
        "q": "Tag for navigation links:",
        "options": [
          "<menu>",
          "<nav>",
          "<links>",
          "<navigation>"
        ],
        "answer": 1,
        "explain": "The correct choice is <nav>. Review the corresponding HTML lesson and try a small example to check your understanding."
      },
      {
        "q": "Independent reusable content:",
        "options": [
          "<section>",
          "<article>",
          "<div>",
          "<aside>"
        ],
        "answer": 1,
        "explain": "The correct choice is <article>. Review the corresponding HTML lesson and try a small example to check your understanding."
      }
    ]
  },
  "css": {
    "labs": [
      {
        "title": "Introduction to CSS practice",
        "level": "Starter",
        "scenario": "Make all <p> red and 18px.",
        "language": "css",
        "starter": "<style>\n  /* your CSS */\n</style>\n<p>Red text</p>",
        "tasks": [
          "Make all <p> red and 18px.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: Red",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "The Box Model practice",
        "level": "Core",
        "scenario": "Give .box width 200px, padding 20px, blue border 2px, margin 10px auto.",
        "language": "css",
        "starter": "<style>.box{}</style><div class=\"box\">Hi</div>",
        "tasks": [
          "Give .box width 200px, padding 20px, blue border 2px, margin 10px auto.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: Hi",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "Flexbox Layout practice",
        "level": "Challenge",
        "scenario": "Center .child inside .parent (300x200) using flex.",
        "language": "css",
        "starter": "<style>.parent{width:300px;height:200px;border:1px solid #888}.child{}</style>\n<div class=\"parent\"><div class=\"child\">Center me</div></div>",
        "tasks": [
          "Center .child inside .parent (300x200) using flex.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: Center",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      }
    ],
    "quiz": [
      {
        "q": "Class selector prefix:",
        "options": [
          "#",
          ".",
          "&",
          "$"
        ],
        "answer": 1,
        "explain": "The correct choice is .. Review the corresponding CSS lesson and try a small example to check your understanding."
      },
      {
        "q": "ID selector prefix:",
        "options": [
          "#",
          ".",
          "@",
          "*"
        ],
        "answer": 0,
        "explain": "The correct choice is #. Review the corresponding CSS lesson and try a small example to check your understanding."
      },
      {
        "q": "Order of box model (out→in):",
        "options": [
          "margin, border, padding, content",
          "padding, margin, border, content",
          "border, margin, padding, content",
          "content, padding, border, margin"
        ],
        "answer": 0,
        "explain": "The correct choice is margin, border, padding, content. Review the corresponding CSS lesson and try a small example to check your understanding."
      },
      {
        "q": "Round corners:",
        "options": [
          "corner-radius",
          "border-radius",
          "round",
          "radius"
        ],
        "answer": 1,
        "explain": "The correct choice is border-radius. Review the corresponding CSS lesson and try a small example to check your understanding."
      },
      {
        "q": "Main-axis alignment:",
        "options": [
          "align-items",
          "justify-content",
          "place-items",
          "flex-align"
        ],
        "answer": 1,
        "explain": "The correct choice is justify-content. Review the corresponding CSS lesson and try a small example to check your understanding."
      },
      {
        "q": "Smooth state change:",
        "options": [
          "@keyframes",
          "transition",
          "animate",
          "morph"
        ],
        "answer": 1,
        "explain": "The correct choice is transition. Review the corresponding CSS lesson and try a small example to check your understanding."
      },
      {
        "q": "Run animation forever:",
        "options": [
          "forever",
          "infinite",
          "loop",
          "repeat-all"
        ],
        "answer": 1,
        "explain": "The correct choice is infinite. Review the corresponding CSS lesson and try a small example to check your understanding."
      },
      {
        "q": "3 equal columns:",
        "options": [
          "grid-cols:3",
          "columns:3",
          "grid-template-columns:repeat(3,1fr)",
          "3fr"
        ],
        "answer": 2,
        "explain": "The correct choice is grid-template-columns:repeat(3,1fr). Review the corresponding CSS lesson and try a small example to check your understanding."
      }
    ]
  },
  "javascript": {
    "labs": [
      {
        "title": "Introduction to JavaScript practice",
        "level": "Starter",
        "scenario": "console.log the string 'Hello, JS!'",
        "language": "javascript",
        "starter": "// log here",
        "tasks": [
          "console.log the string 'Hello, JS!'",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: Hello, JS!",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "Functions practice",
        "level": "Core",
        "scenario": "Arrow function `double = n => n*2`. Log double(7).",
        "language": "javascript",
        "starter": "const double = ;\nconsole.log(double(7));",
        "tasks": [
          "Arrow function `double = n => n*2`. Log double(7).",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: 14",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "DOM Manipulation practice",
        "level": "Challenge",
        "scenario": "Set the text of element with id 'msg' to 'Hello DOM!'.",
        "language": "javascript",
        "starter": "<p id=\"msg\"></p>\n<script>\n  // your JS\n</script>",
        "tasks": [
          "Set the text of element with id 'msg' to 'Hello DOM!'.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: Hello DOM",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      }
    ],
    "quiz": [
      {
        "q": "Declare a constant:",
        "options": [
          "var",
          "let",
          "const",
          "final"
        ],
        "answer": 2,
        "explain": "The correct choice is const. Review the corresponding JavaScript lesson and try a small example to check your understanding."
      },
      {
        "q": "Print to console:",
        "options": [
          "print()",
          "console.log()",
          "echo()",
          "log.print()"
        ],
        "answer": 1,
        "explain": "The correct choice is console.log(). Review the corresponding JavaScript lesson and try a small example to check your understanding."
      },
      {
        "q": "Arrow syntax:",
        "options": [
          "function => {}",
          "() => {}",
          "=> () {}",
          "fn() => {}"
        ],
        "answer": 1,
        "explain": "The correct choice is () => {}. Review the corresponding JavaScript lesson and try a small example to check your understanding."
      },
      {
        "q": "Rest params syntax:",
        "options": [
          "...args",
          "*args",
          "&args",
          "args[]"
        ],
        "answer": 0,
        "explain": "The correct choice is ...args. Review the corresponding JavaScript lesson and try a small example to check your understanding."
      },
      {
        "q": "Modern query:",
        "options": [
          "find()",
          "querySelector()",
          "select()",
          "search()"
        ],
        "answer": 1,
        "explain": "The correct choice is querySelector(). Review the corresponding JavaScript lesson and try a small example to check your understanding."
      },
      {
        "q": "Attach event handler:",
        "options": [
          "onEvent()",
          "addEventListener()",
          "bind()",
          "listen()"
        ],
        "answer": 1,
        "explain": "The correct choice is addEventListener(). Review the corresponding JavaScript lesson and try a small example to check your understanding."
      },
      {
        "q": "Click event name:",
        "options": [
          "onclick",
          "click",
          "tap",
          "press"
        ],
        "answer": 1,
        "explain": "The correct choice is click. Review the corresponding JavaScript lesson and try a small example to check your understanding."
      },
      {
        "q": "Parse response body as JSON:",
        "options": [
          "r.body",
          "r.json()",
          "JSON.parse(r)",
          "r.toJSON()"
        ],
        "answer": 1,
        "explain": "The correct choice is r.json(). Review the corresponding JavaScript lesson and try a small example to check your understanding."
      }
    ]
  },
  "typescript": {
    "labs": [
      {
        "title": "Introduction to TypeScript practice",
        "level": "Starter",
        "scenario": "Write a typed function `shout(text: string): string` that returns the text in UPPERCASE, then log shout(\"codelearn\").",
        "language": "typescript",
        "starter": "function shout(text: string): string {\n  // return the uppercase text\n}\n\nconsole.log(shout(\"codelearn\"));",
        "tasks": [
          "Write a typed function `shout(text: string): string` that returns the text in UPPERCASE, then log shout(\"codelearn\").",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: CODELEARN",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "Basic Types & Inference practice",
        "level": "Core",
        "scenario": "Declare `scores: number[]` with 3 numbers and log their average.",
        "language": "typescript",
        "starter": "const scores: number[] = [];\n// log the average\n",
        "tasks": [
          "Declare `scores: number[]` with 3 numbers and log their average.",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: 90",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      },
      {
        "title": "Typed Functions practice",
        "level": "Challenge",
        "scenario": "Write `total(...nums: number[]): number` and log total(1,2,3,4).",
        "language": "typescript",
        "starter": "const total = (...nums: number[]): number => {\n  return 0;\n};\nconsole.log(total(1, 2, 3, 4));",
        "tasks": [
          "Write `total(...nums: number[]): number` and log total(1,2,3,4).",
          "Run the starter code and identify what must change.",
          "Implement your solution without looking at the answer.",
          "Run it with the provided example and check the result.",
          "Change the inputs and describe what happens."
        ],
        "successCriteria": [
          "The output includes: 10",
          "The solution runs without errors.",
          "You can explain each change you made."
        ],
        "hint": "Use the lesson demonstration as a reference, but adapt it to this task."
      }
    ],
    "quiz": [
      {
        "q": "TypeScript is best described as:",
        "options": [
          "A new language unrelated to JS",
          "A typed superset of JavaScript",
          "A JS framework",
          "A browser engine"
        ],
        "answer": 1,
        "explain": "The correct choice is A typed superset of JavaScript. Review the corresponding TypeScript lesson and try a small example to check your understanding."
      },
      {
        "q": "Which type means \"any value, but check before using\"?",
        "options": [
          "any",
          "unknown",
          "never",
          "void"
        ],
        "answer": 1,
        "explain": "The correct choice is unknown. Review the corresponding TypeScript lesson and try a small example to check your understanding."
      },
      {
        "q": "An optional parameter is marked with:",
        "options": [
          "!",
          "?",
          "*",
          "..."
        ],
        "answer": 1,
        "explain": "The correct choice is ?. Review the corresponding TypeScript lesson and try a small example to check your understanding."
      },
      {
        "q": "`readonly` on a property means:",
        "options": [
          "It is private",
          "It cannot be reassigned",
          "It is optional",
          "It is static"
        ],
        "answer": 1,
        "explain": "The correct choice is It cannot be reassigned. Review the corresponding TypeScript lesson and try a small example to check your understanding."
      },
      {
        "q": "A custom type guard returns:",
        "options": [
          "boolean",
          "v is T",
          "T",
          "unknown"
        ],
        "answer": 1,
        "explain": "The correct choice is v is T. Review the corresponding TypeScript lesson and try a small example to check your understanding."
      },
      {
        "q": "`<T extends { length: number }>` is a:",
        "options": [
          "default",
          "constraint",
          "cast",
          "guard"
        ],
        "answer": 1,
        "explain": "The correct choice is constraint. Review the corresponding TypeScript lesson and try a small example to check your understanding."
      },
      {
        "q": "A class promising to satisfy an interface uses:",
        "options": [
          "extends",
          "implements",
          "satisfies",
          "with"
        ],
        "answer": 1,
        "explain": "The correct choice is implements. Review the corresponding TypeScript lesson and try a small example to check your understanding."
      },
      {
        "q": "`Record<string, number>` describes:",
        "options": [
          "An array",
          "An object map of string keys to numbers",
          "A tuple",
          "A class"
        ],
        "answer": 1,
        "explain": "The correct choice is An object map of string keys to numbers. Review the corresponding TypeScript lesson and try a small example to check your understanding."
      }
    ]
  },
  "java": {
    "labs": [
      {
        "title": "FizzBuzz with switch",
        "level": "Starter",
        "scenario": "Print numbers 1–100, replacing multiples of 3 with 'Fizz', 5 with 'Buzz', and both with 'FizzBuzz', using a `switch` expression.",
        "tasks": [
          "Review the Java lessons relevant to this task and identify the required inputs and outputs.",
          "Print numbers 1–100, replacing multiples of 3 with 'Fizz', 5 with 'Buzz', and both with 'FizzBuzz', using a `switch` expression.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Java concepts your solution uses and why."
        ],
        "language": "java",
        "successCriteria": [
          "Your solution satisfies this brief: Print numbers 1–100, replacing multiples of 3 with 'Fizz', 5 with 'Buzz', and both with 'FizzBuzz', using a `switch` expression.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `n % 3 == 0 && n % 5 == 0` as your first case check."
      },
      {
        "title": "Immutable Point record",
        "level": "Core",
        "scenario": "Create a `Point` record with `x` and `y` fields, then write a method that returns the distance between two points.",
        "tasks": [
          "Review the Java lessons relevant to this task and identify the required inputs and outputs.",
          "Create a `Point` record with `x` and `y` fields, then write a method that returns the distance between two points.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Java concepts your solution uses and why."
        ],
        "language": "java",
        "successCriteria": [
          "Your solution satisfies this brief: Create a `Point` record with `x` and `y` fields, then write a method that returns the distance between two points.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "`record Point(double x, double y) {}` auto-generates accessors like `point.x()`."
      },
      {
        "title": "Word frequency counter",
        "level": "Challenge",
        "scenario": "Read a sentence and use a `HashMap<String, Integer>` to count occurrences of each word.",
        "tasks": [
          "Review the Java lessons relevant to this task and identify the required inputs and outputs.",
          "Read a sentence and use a `HashMap<String, Integer>` to count occurrences of each word.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Java concepts your solution uses and why."
        ],
        "language": "java",
        "successCriteria": [
          "Your solution satisfies this brief: Read a sentence and use a `HashMap<String, Integer>` to count occurrences of each word.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `map.merge(word, 1, Integer::sum)` to increment counts."
      }
    ],
    "quiz": [
      {
        "q": "Which Java concept best matches this task? Install a JDK, set `JAVA_HOME`, and compile/run a `HelloWorld.java` file with `javac` and `java` from the command line.",
        "options": [
          "Setting up the JDK",
          "Variables and types",
          "Control flow",
          "Methods"
        ],
        "answer": 0,
        "explain": "Setting up the JDK: Install a JDK, set `JAVA_HOME`, and compile/run a `HelloWorld.java` file with `javac` and `java` from the command line."
      },
      {
        "q": "Which Java concept best matches this task? Write `if`/`else`, `switch` expressions, `for`, `while` and `do-while` loops to branch and repeat logic.",
        "options": [
          "Methods",
          "Control flow",
          "Arrays",
          "Classes and objects"
        ],
        "answer": 1,
        "explain": "Control flow: Write `if`/`else`, `switch` expressions, `for`, `while` and `do-while` loops to branch and repeat logic."
      },
      {
        "q": "Which Java concept best matches this task? Define a class with fields and a constructor, then instantiate objects with `new` and call their methods.",
        "options": [
          "Inheritance",
          "Interfaces",
          "Classes and objects",
          "Abstract classes"
        ],
        "answer": 2,
        "explain": "Classes and objects: Define a class with fields and a constructor, then instantiate objects with `new` and call their methods."
      },
      {
        "q": "Which Java concept best matches this task? Declare an `interface` with abstract methods and implement it in multiple unrelated classes.",
        "options": [
          "Abstract classes",
          "Records",
          "List, Set, Map",
          "Interfaces"
        ],
        "answer": 3,
        "explain": "Interfaces: Declare an `interface` with abstract methods and implement it in multiple unrelated classes."
      },
      {
        "q": "Which Java concept best matches this task? Store and retrieve data using `ArrayList`, `HashSet` and `HashMap` from `java.util`.",
        "options": [
          "List, Set, Map",
          "Iterators",
          "Generics",
          "Streams API"
        ],
        "answer": 0,
        "explain": "List, Set, Map: Store and retrieve data using `ArrayList`, `HashSet` and `HashMap` from `java.util`."
      },
      {
        "q": "Which Java concept best matches this task? Write a generic class or method with `<T>` to work with any type while keeping compile-time type safety.",
        "options": [
          "Streams API",
          "Generics",
          "Optional",
          "Exceptions"
        ],
        "answer": 1,
        "explain": "Generics: Write a generic class or method with `<T>` to work with any type while keeping compile-time type safety."
      },
      {
        "q": "Which Java concept best matches this task? Throw and catch checked and unchecked exceptions with `try`/`catch`/`finally`, and create a custom exception class.",
        "options": [
          "File I/O",
          "Concurrency basics",
          "Exceptions",
          "Maven & Gradle"
        ],
        "answer": 2,
        "explain": "Exceptions: Throw and catch checked and unchecked exceptions with `try`/`catch`/`finally`, and create a custom exception class."
      },
      {
        "q": "Which Java concept best matches this task? Start a new thread with `Thread` or `Runnable`, and synchronize shared state with the `synchronized` keyword.",
        "options": [
          "Maven & Gradle",
          "Unit testing with JUnit",
          "Setting up the JDK",
          "Concurrency basics"
        ],
        "answer": 3,
        "explain": "Concurrency basics: Start a new thread with `Thread` or `Runnable`, and synchronize shared state with the `synchronized` keyword."
      }
    ]
  },
  "csharp": {
    "labs": [
      {
        "title": "Pattern-matching calculator",
        "level": "Starter",
        "scenario": "Write a method that takes an operator string and two numbers, using a `switch` expression to return the result.",
        "tasks": [
          "Review the C# lessons relevant to this task and identify the required inputs and outputs.",
          "Write a method that takes an operator string and two numbers, using a `switch` expression to return the result.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which C# concepts your solution uses and why."
        ],
        "language": "csharp",
        "successCriteria": [
          "Your solution satisfies this brief: Write a method that takes an operator string and two numbers, using a `switch` expression to return the result.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `_` as the default arm to throw for unknown operators."
      },
      {
        "title": "LINQ top scorer",
        "level": "Core",
        "scenario": "Given a list of `Player` records with names and scores, use LINQ to find the top 3 scorers sorted descending.",
        "tasks": [
          "Review the C# lessons relevant to this task and identify the required inputs and outputs.",
          "Given a list of `Player` records with names and scores, use LINQ to find the top 3 scorers sorted descending.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which C# concepts your solution uses and why."
        ],
        "language": "csharp",
        "successCriteria": [
          "Your solution satisfies this brief: Given a list of `Player` records with names and scores, use LINQ to find the top 3 scorers sorted descending.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Chain `.OrderByDescending(p => p.Score).Take(3)`."
      },
      {
        "title": "Async file downloader",
        "level": "Challenge",
        "scenario": "Write an `async Task<string>` method that reads a local file's contents without blocking the calling thread.",
        "tasks": [
          "Review the C# lessons relevant to this task and identify the required inputs and outputs.",
          "Write an `async Task<string>` method that reads a local file's contents without blocking the calling thread.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which C# concepts your solution uses and why."
        ],
        "language": "csharp",
        "successCriteria": [
          "Your solution satisfies this brief: Write an `async Task<string>` method that reads a local file's contents without blocking the calling thread.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `await File.ReadAllTextAsync(path)`."
      }
    ],
    "quiz": [
      {
        "q": "Which C# concept best matches this task? Scaffold a console app with `dotnet new console` and run it with `dotnet run`.",
        "options": [
          "Hello .NET",
          "Types and variables",
          "Control flow",
          "Methods"
        ],
        "answer": 0,
        "explain": "Hello .NET: Scaffold a console app with `dotnet new console` and run it with `dotnet run`."
      },
      {
        "q": "Which C# concept best matches this task? Write `if`, `switch` expressions with pattern matching, and `for`/`foreach` loops.",
        "options": [
          "Methods",
          "Control flow",
          "Namespaces",
          "Classes and structs"
        ],
        "answer": 1,
        "explain": "Control flow: Write `if`, `switch` expressions with pattern matching, and `for`/`foreach` loops."
      },
      {
        "q": "Which C# concept best matches this task? Compare reference-type `class` with value-type `struct`, and choose the right one for a data model.",
        "options": [
          "Properties",
          "Interfaces",
          "Classes and structs",
          "Inheritance"
        ],
        "answer": 2,
        "explain": "Classes and structs: Compare reference-type `class` with value-type `struct`, and choose the right one for a data model."
      },
      {
        "q": "Which C# concept best matches this task? Declare an `interface` and implement it across multiple classes to enable polymorphism.",
        "options": [
          "Inheritance",
          "Records",
          "Collections",
          "Interfaces"
        ],
        "answer": 3,
        "explain": "Interfaces: Declare an `interface` and implement it across multiple classes to enable polymorphism."
      },
      {
        "q": "Which C# concept best matches this task? Work with `List<T>`, `Dictionary<TKey,TValue>` and `HashSet<T>` from `System.Collections.Generic`.",
        "options": [
          "Collections",
          "LINQ queries",
          "Nullable types",
          "JSON serialization"
        ],
        "answer": 0,
        "explain": "Collections: Work with `List<T>`, `Dictionary<TKey,TValue>` and `HashSet<T>` from `System.Collections.Generic`."
      },
      {
        "q": "Which C# concept best matches this task? Use nullable reference types (`string?`) and the null-conditional operator `?.` to avoid `NullReferenceException`.",
        "options": [
          "JSON serialization",
          "Nullable types",
          "File I/O",
          "Async and tasks"
        ],
        "answer": 1,
        "explain": "Nullable types: Use nullable reference types (`string?`) and the null-conditional operator `?.` to avoid `NullReferenceException`."
      },
      {
        "q": "Which C# concept best matches this task? Write asynchronous methods with `async`/`await` returning `Task<T>`.",
        "options": [
          "Dependency injection",
          "Minimal APIs",
          "Async and tasks",
          "Testing"
        ],
        "answer": 2,
        "explain": "Async and tasks: Write asynchronous methods with `async`/`await` returning `Task<T>`."
      },
      {
        "q": "Which C# concept best matches this task? Define HTTP endpoints with `app.MapGet`/`MapPost` in a minimal API `Program.cs`.",
        "options": [
          "Testing",
          "Publishing",
          "Hello .NET",
          "Minimal APIs"
        ],
        "answer": 3,
        "explain": "Minimal APIs: Define HTTP endpoints with `app.MapGet`/`MapPost` in a minimal API `Program.cs`."
      }
    ]
  },
  "go": {
    "labs": [
      {
        "title": "Word counter",
        "level": "Starter",
        "scenario": "Write a function that takes a string and returns a `map[string]int` of word counts.",
        "tasks": [
          "Review the Go lessons relevant to this task and identify the required inputs and outputs.",
          "Write a function that takes a string and returns a `map[string]int` of word counts.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Go concepts your solution uses and why."
        ],
        "language": "go",
        "successCriteria": [
          "Your solution satisfies this brief: Write a function that takes a string and returns a `map[string]int` of word counts.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `strings.Fields(s)` to split on whitespace."
      },
      {
        "title": "Concurrent sum",
        "level": "Core",
        "scenario": "Split a slice of numbers into chunks and sum each chunk in a goroutine, combining results over a channel.",
        "tasks": [
          "Review the Go lessons relevant to this task and identify the required inputs and outputs.",
          "Split a slice of numbers into chunks and sum each chunk in a goroutine, combining results over a channel.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Go concepts your solution uses and why."
        ],
        "language": "go",
        "successCriteria": [
          "Your solution satisfies this brief: Split a slice of numbers into chunks and sum each chunk in a goroutine, combining results over a channel.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use a `sync.WaitGroup` to wait for all goroutines before reading results."
      },
      {
        "title": "Custom error wrapping",
        "level": "Challenge",
        "scenario": "Write a function that reads a file and wraps any error with additional context using `fmt.Errorf(\"reading config: %w\", err)`.",
        "tasks": [
          "Review the Go lessons relevant to this task and identify the required inputs and outputs.",
          "Write a function that reads a file and wraps any error with additional context using `fmt.Errorf(\"reading config: %w\", err)`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Go concepts your solution uses and why."
        ],
        "language": "go",
        "successCriteria": [
          "Your solution satisfies this brief: Write a function that reads a file and wraps any error with additional context using `fmt.Errorf(\"reading config: %w\", err)`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `errors.Unwrap` or `errors.Is` in a test to verify wrapping works."
      }
    ],
    "quiz": [
      {
        "q": "Which Go concept best matches this task? Install the Go toolchain and run your first program with `go run main.go`.",
        "options": [
          "Installing Go",
          "Variables and types",
          "Functions",
          "Structs"
        ],
        "answer": 0,
        "explain": "Installing Go: Install the Go toolchain and run your first program with `go run main.go`."
      },
      {
        "q": "Which Go concept best matches this task? Define functions with multiple return values, including the idiomatic `(result, error)` pattern.",
        "options": [
          "Structs",
          "Functions",
          "Slices and maps",
          "Methods and interfaces"
        ],
        "answer": 1,
        "explain": "Functions: Define functions with multiple return values, including the idiomatic `(result, error)` pattern."
      },
      {
        "q": "Which Go concept best matches this task? Attach methods to types with receiver syntax, and satisfy an `interface` implicitly.",
        "options": [
          "Error handling",
          "Packages and modules",
          "Methods and interfaces",
          "Pointers"
        ],
        "answer": 2,
        "explain": "Methods and interfaces: Attach methods to types with receiver syntax, and satisfy an `interface` implicitly."
      },
      {
        "q": "Which Go concept best matches this task? Organize code into packages and manage dependencies with `go.mod` via `go mod init`.",
        "options": [
          "Pointers",
          "Generics",
          "Goroutines",
          "Packages and modules"
        ],
        "answer": 3,
        "explain": "Packages and modules: Organize code into packages and manage dependencies with `go.mod` via `go mod init`."
      },
      {
        "q": "Which Go concept best matches this task? Launch concurrent work with the `go` keyword and understand the goroutine scheduler.",
        "options": [
          "Goroutines",
          "Channels",
          "select",
          "sync package"
        ],
        "answer": 0,
        "explain": "Goroutines: Launch concurrent work with the `go` keyword and understand the goroutine scheduler."
      },
      {
        "q": "Which Go concept best matches this task? Use `select` to wait on multiple channel operations and implement timeouts.",
        "options": [
          "sync package",
          "select",
          "Context",
          "net/http basics"
        ],
        "answer": 1,
        "explain": "select: Use `select` to wait on multiple channel operations and implement timeouts."
      },
      {
        "q": "Which Go concept best matches this task? Handle HTTP requests with `http.HandleFunc` and start a server via `http.ListenAndServe`.",
        "options": [
          "JSON APIs",
          "Middleware",
          "net/http basics",
          "Testing"
        ],
        "answer": 2,
        "explain": "net/http basics: Handle HTTP requests with `http.HandleFunc` and start a server via `http.ListenAndServe`."
      },
      {
        "q": "Which Go concept best matches this task? Wrap `http.Handler` functions to add logging or auth as reusable middleware.",
        "options": [
          "Testing",
          "Deploying a Go binary",
          "Installing Go",
          "Middleware"
        ],
        "answer": 3,
        "explain": "Middleware: Wrap `http.Handler` functions to add logging or auth as reusable middleware."
      }
    ]
  },
  "rust": {
    "labs": [
      {
        "title": "Ownership puzzle",
        "level": "Starter",
        "scenario": "Write a function that takes ownership of a `String`, appends text, and returns it, then call it and print the result.",
        "tasks": [
          "Review the Rust lessons relevant to this task and identify the required inputs and outputs.",
          "Write a function that takes ownership of a `String`, appends text, and returns it, then call it and print the result.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Rust concepts your solution uses and why."
        ],
        "language": "rust",
        "successCriteria": [
          "Your solution satisfies this brief: Write a function that takes ownership of a `String`, appends text, and returns it, then call it and print the result.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Passing by value moves the `String`; return it to reuse the caller's variable."
      },
      {
        "title": "Enum-based shape area",
        "level": "Core",
        "scenario": "Define an enum `Shape` with `Circle(f64)` and `Rectangle(f64, f64)` variants, and write a `match`-based `area` function.",
        "tasks": [
          "Review the Rust lessons relevant to this task and identify the required inputs and outputs.",
          "Define an enum `Shape` with `Circle(f64)` and `Rectangle(f64, f64)` variants, and write a `match`-based `area` function.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Rust concepts your solution uses and why."
        ],
        "language": "rust",
        "successCriteria": [
          "Your solution satisfies this brief: Define an enum `Shape` with `Circle(f64)` and `Rectangle(f64, f64)` variants, and write a `match`-based `area` function.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "`match shape { Shape::Circle(r) => ..., Shape::Rectangle(w, h) => ... }`"
      },
      {
        "title": "Result-based parser",
        "level": "Challenge",
        "scenario": "Write a function that parses a string into an `i32`, returning a custom `Result<i32, ParseError>`.",
        "tasks": [
          "Review the Rust lessons relevant to this task and identify the required inputs and outputs.",
          "Write a function that parses a string into an `i32`, returning a custom `Result<i32, ParseError>`.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Rust concepts your solution uses and why."
        ],
        "language": "rust",
        "successCriteria": [
          "Your solution satisfies this brief: Write a function that parses a string into an `i32`, returning a custom `Result<i32, ParseError>`.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use `.map_err()` to convert `std::num::ParseIntError` into your own error type."
      }
    ],
    "quiz": [
      {
        "q": "Which Rust concept best matches this task? Create a new project with `cargo new`, and understand how `cargo build`/`cargo run` invoke `rustc`.",
        "options": [
          "Cargo and rustc",
          "Variables and mutability",
          "Types",
          "Functions"
        ],
        "answer": 0,
        "explain": "Cargo and rustc: Create a new project with `cargo new`, and understand how `cargo build`/`cargo run` invoke `rustc`."
      },
      {
        "q": "Which Rust concept best matches this task? Use Rust's scalar types (`i32`, `f64`, `bool`, `char`) and compound types like tuples and arrays.",
        "options": [
          "Functions",
          "Types",
          "Control flow",
          "Ownership rules"
        ],
        "answer": 1,
        "explain": "Types: Use Rust's scalar types (`i32`, `f64`, `bool`, `char`) and compound types like tuples and arrays."
      },
      {
        "q": "Which Rust concept best matches this task? Understand that each value has a single owner, and that assignment moves rather than copies non-`Copy` types.",
        "options": [
          "Borrowing",
          "Slices",
          "Ownership rules",
          "Lifetimes"
        ],
        "answer": 2,
        "explain": "Ownership rules: Understand that each value has a single owner, and that assignment moves rather than copies non-`Copy` types."
      },
      {
        "q": "Which Rust concept best matches this task? Use `&str` and `&[T]` slices to reference a contiguous portion of a string or array.",
        "options": [
          "Lifetimes",
          "Smart pointers",
          "Structs",
          "Slices"
        ],
        "answer": 3,
        "explain": "Slices: Use `&str` and `&[T]` slices to reference a contiguous portion of a string or array."
      },
      {
        "q": "Which Rust concept best matches this task? Define a `struct` with named fields and implement behavior in an `impl` block.",
        "options": [
          "Structs",
          "Enums and pattern matching",
          "Traits",
          "Generics"
        ],
        "answer": 0,
        "explain": "Structs: Define a `struct` with named fields and implement behavior in an `impl` block."
      },
      {
        "q": "Which Rust concept best matches this task? Define shared behavior with `trait` and implement it for multiple types, including default methods.",
        "options": [
          "Generics",
          "Traits",
          "Error handling",
          "Modules and crates"
        ],
        "answer": 1,
        "explain": "Traits: Define shared behavior with `trait` and implement it for multiple types, including default methods."
      },
      {
        "q": "Which Rust concept best matches this task? Organize code with `mod` and expose items with `pub`, and add dependencies via `Cargo.toml`.",
        "options": [
          "Collections",
          "Testing",
          "Modules and crates",
          "Concurrency with threads"
        ],
        "answer": 2,
        "explain": "Modules and crates: Organize code with `mod` and expose items with `pub`, and add dependencies via `Cargo.toml`."
      },
      {
        "q": "Which Rust concept best matches this task? Write `#[test]` functions and run them with `cargo test`.",
        "options": [
          "Concurrency with threads",
          "async/await",
          "Cargo and rustc",
          "Testing"
        ],
        "answer": 3,
        "explain": "Testing: Write `#[test]` functions and run them with `cargo test`."
      }
    ]
  }
};

export default set1;
