  def m(&b)
    b
  end

  m{
    a = 1
    a + 2
  }.call
