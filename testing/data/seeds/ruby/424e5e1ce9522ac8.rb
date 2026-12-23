  class Foo
    def hello = nil
  end

  r2 = Ractor.new do
    1000.times do
      o = Foo.new
      o.hello
    end
  end

  1000.times do
    class Foo
      def hello = nil
    end
  end

  r2.value

  true
