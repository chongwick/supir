  lambda { a = lambda { break }; $x = :ng; a[]; $x = :ok }.call
  $x
