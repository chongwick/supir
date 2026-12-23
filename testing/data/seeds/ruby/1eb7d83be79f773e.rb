    klass = Class.new
    init_ivars = (RubyVM::Shape::SHAPE_MAX_FIELDS + 1).times.map { |i| "@ivar_#{i} = #{i}" }
    klass.class_eval(<<~RUBY)
      def initialize(init = false)
        if init
          #{init_ivars.join(";")}
        end
      end
    RUBY
    assert_predicate RubyVM::Shape.of(klass.new), :complex?
    assert_predicate RubyVM::Shape.of(klass.new.dup), :complex?
    assert_predicate RubyVM::Shape.of(klass.new(true)), :complex?
    assert_predicate RubyVM::Shape.of(klass.new(true).dup), :complex?
