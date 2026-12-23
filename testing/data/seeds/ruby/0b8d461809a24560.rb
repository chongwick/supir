  b = proc{
    a = :ok
    binding
  }.call
  a = :ng
  eval("a", b)
