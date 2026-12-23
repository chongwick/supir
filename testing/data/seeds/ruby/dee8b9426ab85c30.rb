  module Container
    Foo = 1
    Bar = 2

    class << self
      attr_accessor :count

      def const_missing(name)
        @count += 1
        @count == 1 ? Foo : Bar
      end
    end

    @count = 0
  end

  def const
    Container::Baz
  end

  const
  const
