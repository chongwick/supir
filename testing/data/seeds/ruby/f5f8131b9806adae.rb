  lambda { a = lambda { return }; $x = :ng; a[]; $x = :ok }.call
  $x
