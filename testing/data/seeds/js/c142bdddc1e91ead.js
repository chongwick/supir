a = () => {
  let x
  with ({}) x = () => { "use strict"; delete this }
  return x
}
a()()


// Make sure that we correctly resolve this when compiling a program in an arrow
// function.
a = ()=>eval('"use strict"; delete this')
a()
