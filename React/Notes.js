//a) create a new React Project --> npm create vite@latest
        // -- enter project name
        // -- select react framework
        // -- selecct java script variant
        // -- select ES Lint
        // -- select yes
//b) run react project --> npm run dev
//c) change directory or folder --> cd folderName  or cd..
//d) install any third party library or package in react --> npm i packageName
                    // example--> npm i react-icons , npm i react-router-dom
//e)Always create new file inside src folder with Capital Name example -->One.jsx , Demo.jsx
//f) After creating File create a functional component using rafce ,rfc, rfce rafc



// React --> react is a open-source frontend java script library used build user interface specially for single page application. it allows developer to build complex UI by breaking it into small manageable piece of code called components

// Component --> small resuable piece of code. component can be define using two way class based component and functional component. functional component are same as you decleare function in  js. but here functional component returns a react element. component is a combination of html css and js code

// JSX-->javascript xml. it allows you to write html inside javascript

// Virtual DOM --> it is a light weight copy of real DOM. whenever any components state or props changes react creates a new virtual DOM tree and compare it to the previous tree and than apply minimum set of changes neccessary to actual DOM

// States --> state is used to store a data that can be changed over a period of time

// Hooks --> hooks are functions that are used to define states in your react application . for example --> useState, useRef , useEffect , useReducer etc

// a) useState Hook --> used to store a value (state) or can also be used to re-render of component. it takes a array of two arguments first a variable and second is a function. that function is used to update the value of variable . and whenever that function is called react re-render the whole component

// Spread Operator --> used to copy the array or object into new array or object example --> 
        // let arr = [10, 20, 30, 40];
        // let copyArr = [...arr] // [10, 20, 30, 40]

//b) useRef --> useRef hook is used to copy any react element(copy the reference(address) of any react element)

// props --> with the help of props you can pass data from parent component to child component. props are read only they can not be changed by the child component

// Controlled component --> controlled component is a form element whose value is controlled by react state and onchange event

// uncontrolled component --> component in which form element is directly controlled by DOM. for example  use ref can diretly manipulate the DOM

// useEffect Hook --> useEffect hook is used to run side effect such as updating the dom element , fetching api etc.

// context Api -->with the help of context api you can define global state in your react application (data can be available for all component , no need to pass through props). it can also avoid props drilling

// Steps to create Global State using context api -->
        // a)create a context file --> using createContext
        // b) create a state file (for addig , updating and deleting the data inside context this file is for data management in context api)
        // c) after creating state file create a component using rafce
        // d) import context file inside state file
        // e) create a contextProvider and pass value example --> 
                        // <UserContext.Provider value={{x, obj}}>
                        //                 {props.children}
                        // </UserContext.Provider>
        // f) wrap app file inside the state file in main.js example -->

                //  <UserState>
                //          <App />
                // </UserState>

        //g) to access this global state data in any page --> useContext hook is available example --> 
        // let ctx = useContext(UserContext)


// React Optimization technique --> 
// a) React memo --> By default, when a parent component re-renders , all of its child components re-render too.  wrapping a component with React.memo tells react to skip re-rendering it unless its props are changing(different);
                        // react memo caches an entire component so it only re-render if its props are changing.
 
                
                


