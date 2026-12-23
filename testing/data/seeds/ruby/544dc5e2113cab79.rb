  def m
    yield 12345, 67890
  end
  m{|ib,jb|
    ib*2+jb
  }
