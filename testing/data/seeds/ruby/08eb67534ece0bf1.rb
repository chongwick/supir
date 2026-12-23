  class BasicObject
    def no_super = super()
    def no_super_in_block = [1].each { super() }
  end

  def test(name)
    Object.new.send(name)
  rescue NoMethodError => e
    e.class
  end

  test(:no_super)
  test(:no_super_in_block)
  [test(:no_super), test(:no_super_in_block)]
