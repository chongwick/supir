    c = Class.new do
      def self.attr_accessor(...) = super
      def self.private(...) = super(...)
      def self.include(...) = super

      attr_accessor :a
      private :a=
      include Comparable
    end
    assert_send([c, :public_method_defined?, :a])
    assert_send([c, :private_method_defined?, :a=])
    assert_include(c.ancestors, Comparable)

    base = Class.new { def self.decl(...) = attr_reader(...) }
    d = Class.new(base) { def self.decl(*) = super; decl :b }
    assert_send([d, :method_defined?, :b])
