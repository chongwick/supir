  def m
    yield 123
  end
  m{|ib|
    m{|jb|
      ib*jb
    }
  }
