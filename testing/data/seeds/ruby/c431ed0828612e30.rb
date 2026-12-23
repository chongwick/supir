  def call(sub) = (sub << sub).itself

  class Sub < String; end

  call(Sub.new('o')).class
