    cls = Class.new do
      def initialize_clone(orig); throw :initialize_clone; end
      def initialize_dup(orig); throw :initialize_dup; end
    end

    obj = cls.new
    assert_throw(:initialize_clone) {obj.clone}
    assert_throw(:initialize_dup) {obj.dup}
